import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthUser } from '@/lib/auth/spring-auth';
import { saveUserData } from '@/lib/firebase/db';
import { INITIAL_NEWSPAPER_ARTICLES, NewsArticle } from '@/lib/newspaper-data';
import {
  createBackendArticle,
  createBackendExpense,
  deleteBackendArticle,
  deleteBackendExpense,
  fetchBackendArticles,
  fetchBackendExpenses,
} from '@/lib/api/backend-sync';

export interface Expense {
  id: string;
  merchant: string;
  amount: number;
  currency: string;
  category: string;
  date: string;
}

export interface Goal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  category: 'savings' | 'investment' | 'debt' | 'education' | 'other';
  deadline: string;
}

export interface UserProfile {
  xp: number;
  level: number;
  tier: string;
}

interface QuantumState {
  expenses: Expense[];
  goals: Goal[];
  userProfile: UserProfile;
  zenMode: boolean;
  user: AuthUser | null;
  token: string | null;
  isSyncing: boolean;
  articles: NewsArticle[];
  bookmarkedArticleIds: string[];
  
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;
  addGoal: (goal: Omit<Goal, 'id' | 'currentAmount'>) => void;
  updateGoalProgress: (id: string, amount: number) => void;
  addXP: (amount: number) => void;
  toggleZenMode: () => void;
  setAuth: (user: AuthUser | null, token: string | null) => void;
  logout: () => void;
  syncToCloud: () => Promise<void>;
  hydrateFromBackend: (token: string) => Promise<void>;
  setCloudData: (data: { expenses: Expense[], goals: Goal[], userProfile?: UserProfile }) => void;
  addArticle: (article: Omit<NewsArticle, 'id'>) => void;
  deleteArticle: (id: string) => void;
  toggleBookmarkArticle: (id: string) => void;
}

const getTier = (level: number) => {
  if (level >= 50) return 'Quantum Master';
  if (level >= 30) return 'Nexus Voyager';
  if (level >= 10) return 'Plasma Operator';
  return 'Quantum Initiate';
};

export const useQuantumStore = create<QuantumState>()(
  persist(
    (set, get) => ({
      expenses: [],
      goals: [],
      userProfile: { xp: 0, level: 1, tier: 'Quantum Initiate' },
      zenMode: false,
      user: null,
      token: null,
      isSyncing: false,
      articles: INITIAL_NEWSPAPER_ARTICLES,
      bookmarkedArticleIds: [],

      setAuth: (user, token) => set({ user, token }),

      logout: () => set({ user: null, token: null }),

      setCloudData: (data) => set((state) => ({
        expenses: data.expenses || state.expenses,
        goals: data.goals || state.goals,
        userProfile: data.userProfile || state.userProfile
      })),

      syncToCloud: async () => {
        const { user, expenses, goals } = get();
        if (user?.id) {
          set({ isSyncing: true });
          try {
            await saveUserData(user.id, { expenses, goals });
          } catch (e) {
            console.error("Cloud sync failed", e);
          } finally {
            set({ isSyncing: false });
          }
        }
      },

      hydrateFromBackend: async (token) => {
        try {
          const [remoteExpenses, remoteArticles] = await Promise.all([
            fetchBackendExpenses(token),
            fetchBackendArticles(token),
          ]);
          set((state) => {
            const seenArticleIds = new Set<string>();
            const mergedArticles = [...remoteArticles, ...INITIAL_NEWSPAPER_ARTICLES].filter(
              (a) => {
                if (seenArticleIds.has(a.id)) return false;
                seenArticleIds.add(a.id);
                return true;
              }
            );
            return {
              expenses: remoteExpenses.length > 0 ? remoteExpenses : state.expenses,
              articles: remoteArticles.length > 0 ? mergedArticles : state.articles,
            };
          });
        } catch (e) {
          console.error("Failed to hydrate from Spring Boot backend", e);
        }
      },

      addExpense: (expense) => {
        const tempId = Date.now().toString();
        set((state) => {
          const newExpense = { ...expense, id: tempId };
          const newXp = state.userProfile.xp + 10;
          const newLevel = Math.floor(newXp / 100) + 1;
          const newTier = getTier(newLevel);
          return {
            expenses: [...state.expenses, newExpense],
            userProfile: { xp: newXp, level: newLevel, tier: newTier }
          };
        });
        const { token } = get();
        if (token) {
          createBackendExpense(token, expense)
            .then((saved) => {
              set((state) => ({
                expenses: state.expenses.map((e) => (e.id === tempId ? saved : e)),
              }));
            })
            .catch((e) => console.error("Backend expense create failed", e));
        }
        get().syncToCloud();
      },
      
      deleteExpense: (id) => {
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== id),
        }));
        const { token } = get();
        if (token && id.includes("-")) {
          deleteBackendExpense(token, id).catch((e) =>
            console.error("Backend expense delete failed", e)
          );
        }
        get().syncToCloud();
      },

      addGoal: (goal) => {
        set((state) => ({
          goals: [...state.goals, { ...goal, id: Date.now().toString(), currentAmount: 0 }],
        }));
        get().syncToCloud();
      },

      updateGoalProgress: (id, amount) => {
        set((state) => {
          const newGoals = state.goals.map((g) => {
            if (g.id === id) {
              const newAmount = Math.min(g.currentAmount + amount, g.targetAmount);
              return { ...g, currentAmount: newAmount };
            }
            return g;
          });
          
          const completedGoal = newGoals.find(g => g.id === id && g.currentAmount === g.targetAmount && state.goals.find(oldG => oldG.id === id)?.currentAmount !== g.targetAmount);
          
          if (completedGoal) {
             const newXp = state.userProfile.xp + 100;
             const newLevel = Math.floor(newXp / 100) + 1;
             const newTier = getTier(newLevel);
             return {
                 goals: newGoals,
                 userProfile: { xp: newXp, level: newLevel, tier: newTier }
             }
          }

          return { goals: newGoals };
        });
        get().syncToCloud();
      },
        
      addXP: (amount) => {
        set((state) => {
          const newXp = state.userProfile.xp + amount;
          const newLevel = Math.floor(newXp / 100) + 1;
          const newTier = getTier(newLevel);
          return { userProfile: { xp: newXp, level: newLevel, tier: newTier } };
        });
        get().syncToCloud();
      },

      toggleZenMode: () => set((state) => ({ zenMode: !state.zenMode })),

      addArticle: (article) => {
        const tempId = `devnews-${Date.now()}`;
        set((state) => {
          const newArticle: NewsArticle = { ...article, id: tempId };
          const newXp = state.userProfile.xp + 15;
          const newLevel = Math.floor(newXp / 100) + 1;
          return {
            articles: [newArticle, ...state.articles],
            userProfile: { xp: newXp, level: newLevel, tier: getTier(newLevel) },
          };
        });
        const { token } = get();
        if (token) {
          createBackendArticle(token, article)
            .then((saved) => {
              set((state) => ({
                articles: state.articles.map((a) => (a.id === tempId ? saved : a)),
              }));
            })
            .catch((e) => console.error("Backend article create failed", e));
        }
      },

      deleteArticle: (id) => {
        set((state) => ({
          articles: state.articles.filter((a) => a.id !== id),
          bookmarkedArticleIds: state.bookmarkedArticleIds.filter((b) => b !== id),
        }));
        const { token } = get();
        if (token && !id.startsWith("devnews-")) {
          deleteBackendArticle(token, id).catch((e) =>
            console.error("Backend article delete failed", e)
          );
        }
      },

      toggleBookmarkArticle: (id) =>
        set((state) => {
          const exists = state.bookmarkedArticleIds.includes(id);
          return {
            bookmarkedArticleIds: exists
              ? state.bookmarkedArticleIds.filter((b) => b !== id)
              : [...state.bookmarkedArticleIds, id],
          };
        }),
    }),
    {
      name: 'quantum-storage',
      partialize: (state) => ({
        expenses: state.expenses,
        goals: state.goals,
        userProfile: state.userProfile,
        zenMode: state.zenMode,
        user: state.user,
        token: state.token,
        articles: state.articles,
        bookmarkedArticleIds: state.bookmarkedArticleIds,
      }),
    }
  )
);

