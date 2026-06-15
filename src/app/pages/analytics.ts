import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { FinanceService, SavingsGoal } from '../services/finance.service';
import { HighlightDirective } from '../directives/highlight.directive';
import { CategoryIconPipe } from '../pipes/category-icon.pipe';

interface CategoryBreakdown {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  'Alimentação': 'var(--warning)',
  'Trabalho': 'var(--success)',
  'Entretenimento': '#8b5cf6', // purple
  'Saúde': '#ec4899', // pink
  'Lazer': '#f59e0b', // amber
  'Transporte': '#06b6d4', // cyan
  'Moradia': '#3b82f6', // blue
  'Educação': '#10b981', // emerald
  'Outros': '#6b7280' // gray
};

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HighlightDirective, CategoryIconPipe],
  template: `
    <div class="analytics-page animate-fade-in">
      <header class="header">
        <h1>Análise & Objetivos</h1>
        <p class="subtitle">Acompanhe a distribuição dos seus gastos e o progresso dos seus objetivos de poupança.</p>
      </header>

      <div class="analytics-layout">
        <!-- Expenses Breakdown -->
        <main class="breakdown-section glass-panel" appHighlight appHighlightColor="rgba(99, 102, 241, 0.2)">
          <h3>Gastos por Categoria</h3>
          <p class="section-desc">Entenda para onde vai o seu dinheiro mensalmente.</p>

          <div class="chart-container">
            @if (breakdown().length > 0) {
              <!-- Stacked Progress Bar representing all expenses -->
              <div class="stacked-bar">
                @for (item of breakdown(); track item.category) {
                  <div 
                    [style.width.%]="item.percentage" 
                    [style.background-color]="item.color"
                    [title]="item.category + ': ' + item.percentage.toFixed(1) + '%'"
                    class="bar-segment"></div>
                }
              </div>

              <!-- List with details -->
              <div class="breakdown-list">
                @for (item of breakdown(); track item.category) {
                  <div class="breakdown-item">
                    <div class="category-info">
                      <span class="color-indicator" [style.background-color]="item.color"></span>
                      <span class="icon-span cat-icon">{{ item.category | categoryIcon }}</span>
                      <span class="category-name">{{ item.category }}</span>
                    </div>
                    
                    <div class="category-values">
                      <span class="category-amount">{{ item.amount | currency:'BRL':'symbol':'1.2-2' }}</span>
                      <span class="category-pct">{{ item.percentage | number:'1.1-1' }}%</span>
                    </div>
                  </div>
                }
              </div>
            } @else {
              <div class="empty-state">
                <span class="icon-span empty-icon">analytics</span>
                <p>Adicione algumas despesas para visualizar o gráfico de distribuição.</p>
              </div>
            }
          </div>
        </main>

        <!-- Savings Goals Tracker -->
        <aside class="goals-section glass-panel" appHighlight appHighlightColor="rgba(217, 70, 239, 0.2)">
          <h3>Objetivos de Poupança</h3>
          
          <div class="goals-list">
            @for (goal of financeService.savingsGoals(); track goal.id) {
              <div class="goal-item">
                <div class="goal-header">
                  <span class="goal-title">{{ goal.name }}</span>
                  <button (click)="deleteGoal(goal.id)" class="delete-goal-btn">
                    <span class="icon-span">close</span>
                  </button>
                </div>
                
                <div class="goal-numbers">
                  <span>{{ goal.currentAmount | currency:'BRL':'symbol':'1.0-0' }} de {{ goal.targetAmount | currency:'BRL':'symbol':'1.0-0' }}</span>
                  <span>{{ getGoalProgress(goal) | number:'1.0-0' }}%</span>
                </div>
                
                <div class="progress-track">
                  <div 
                    [style.width.%]="getGoalProgress(goal)" 
                    class="progress-fill"></div>
                </div>

                <div class="goal-footer">
                  <span class="deadline">Prazo: {{ goal.deadline | date:'dd/MM/yyyy' }}</span>
                  <!-- Quick savings button to add +500 to goal -->
                  <button (click)="addSavings(goal, 500)" class="btn btn-secondary btn-mini">
                    <span class="icon-span">add</span> R$ 500
                  </button>
                </div>
              </div>
            } @empty {
              <div class="empty-state mini-empty">
                <p>Nenhum objetivo cadastrado.</p>
              </div>
            }
          </div>

          <!-- Add goal Form -->
          <div class="add-goal-box">
            <h4>Novo Objetivo</h4>
            <form [formGroup]="goalForm" (ngSubmit)="onSubmitGoal()" class="goal-form">
              <div class="form-group">
                <input 
                  type="text" 
                  formControlName="name" 
                  placeholder="Nome do objetivo (ex: Carro)" 
                  class="glass-input" />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <input 
                    type="number" 
                    formControlName="targetAmount" 
                    placeholder="Meta R$" 
                    class="glass-input" />
                </div>
                <div class="form-group">
                  <input 
                    type="number" 
                    formControlName="currentAmount" 
                    placeholder="Início R$" 
                    class="glass-input" />
                </div>
              </div>

              <div class="form-group">
                <input 
                  type="date" 
                  formControlName="deadline" 
                  class="glass-input" />
              </div>

              <button type="submit" [disabled]="goalForm.invalid" class="btn btn-primary w-full">
                <span class="icon-span">playlist_add</span>
                <span>Criar Objetivo</span>
              </button>
            </form>
          </div>
        </aside>
      </div>
    </div>
  `,
  styles: [`
    .analytics-page {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px 40px;
    }

    .header {
      margin-bottom: 30px;
    }

    .subtitle {
      color: var(--text-muted);
      margin-top: 6px;
      font-size: 1rem;
    }

    /* Layout */
    .analytics-layout {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 30px;
    }

    .breakdown-section, .goals-section {
      padding: 30px;
    }

    .section-desc {
      color: var(--text-muted);
      font-size: 0.9rem;
      margin: 4px 0 24px;
    }

    /* Chart Bar Segmenting */
    .stacked-bar {
      display: flex;
      height: 24px;
      width: 100%;
      border-radius: var(--radius-sm);
      overflow: hidden;
      background: rgba(255, 255, 255, 0.05);
      margin-bottom: 30px;
      border: 1px solid var(--border-glass);
    }

    .bar-segment {
      height: 100%;
      transition: width var(--transition-normal);
    }

    .breakdown-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .breakdown-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 12px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.03);
    }

    .category-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .color-indicator {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }

    .cat-icon {
      font-size: 20px;
      color: var(--text-muted);
    }

    .category-name {
      font-weight: 500;
      color: var(--text-main);
    }

    .category-values {
      display: flex;
      gap: 20px;
    }

    .category-amount {
      font-weight: 600;
    }

    .category-pct {
      color: var(--text-muted);
      font-size: 0.9rem;
      min-width: 50px;
      text-align: right;
    }

    /* Savings Goals List */
    .goals-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
      margin-bottom: 30px;
    }

    .goal-item {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-glass);
      border-radius: var(--radius-md);
      padding: 16px;
    }

    .goal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .goal-title {
      font-weight: 700;
      font-family: var(--font-display);
      font-size: 1.05rem;
    }

    .delete-goal-btn {
      background: transparent;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color var(--transition-fast);
    }

    .delete-goal-btn:hover {
      color: var(--warning-text);
    }

    .delete-goal-btn span {
      font-size: 18px;
    }

    .goal-numbers {
      display: flex;
      justify-content: space-between;
      font-size: 0.85rem;
      color: var(--text-muted);
      margin-bottom: 8px;
    }

    .progress-track {
      height: 8px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 12px;
      border: 1px solid var(--border-glass);
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--primary), var(--secondary));
      border-radius: 4px;
      transition: width var(--transition-normal);
    }

    .goal-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .deadline {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .btn-mini {
      padding: 4px 10px;
      font-size: 0.8rem;
      border-radius: var(--radius-sm);
    }

    .btn-mini span {
      font-size: 12px;
    }

    /* Add Goal Box */
    .add-goal-box {
      border-top: 1px solid var(--border-glass);
      padding-top: 24px;
    }

    .add-goal-box h4 {
      margin-bottom: 16px;
    }

    .goal-form {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;
      color: var(--text-muted);
      text-align: center;
    }

    .empty-icon {
      font-size: 48px;
      margin-bottom: 12px;
      opacity: 0.5;
    }

    .mini-empty {
      padding: 30px;
      font-size: 0.9rem;
    }

    .w-full {
      width: 100%;
    }

    @media (max-width: 992px) {
      .analytics-layout {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AnalyticsComponent {
  readonly financeService = inject(FinanceService);

  readonly breakdown = computed<CategoryBreakdown[]>(() => {
    const expenses = this.financeService.transactions().filter(t => t.type === 'expense');
    const total = expenses.reduce((sum, t) => sum + t.amount, 0);

    if (total === 0) return [];

    // Group expenses by category
    const groups: Record<string, number> = {};
    expenses.forEach(t => {
      groups[t.category] = (groups[t.category] || 0) + t.amount;
    });

    // Transform to breakdown objects
    return Object.keys(groups).map(category => {
      const amount = groups[category];
      return {
        category,
        amount,
        percentage: (amount / total) * 100,
        color: CATEGORY_COLORS[category] || CATEGORY_COLORS['Outros']
      };
    }).sort((a, b) => b.amount - a.amount);
  });

  readonly goalForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    targetAmount: new FormControl<number | null>(null, [Validators.required, Validators.min(1)]),
    currentAmount: new FormControl<number | null>(0, [Validators.required, Validators.min(0)]),
    deadline: new FormControl('', [Validators.required])
  });

  getGoalProgress(goal: SavingsGoal): number {
    const pct = (goal.currentAmount / goal.targetAmount) * 100;
    return Math.min(pct, 100);
  }

  addSavings(goal: SavingsGoal, amount: number) {
    const updated = {
      ...goal,
      currentAmount: goal.currentAmount + amount
    };
    this.financeService.updateSavingsGoal(updated);
  }

  deleteGoal(id: string) {
    if (confirm('Tem certeza de que deseja remover este objetivo?')) {
      this.financeService.deleteSavingsGoal(id);
    }
  }

  onSubmitGoal() {
    if (this.goalForm.invalid) return;

    const val = this.goalForm.value;

    this.financeService.addSavingsGoal({
      name: val.name || '',
      targetAmount: val.targetAmount || 0,
      currentAmount: val.currentAmount || 0,
      deadline: val.deadline || ''
    });

    this.goalForm.reset({
      name: '',
      targetAmount: null,
      currentAmount: 0,
      deadline: ''
    });
  }
}
