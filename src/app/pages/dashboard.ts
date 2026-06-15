import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FinanceService, Transaction } from '../services/finance.service';
import { CategoryIconPipe } from '../pipes/category-icon.pipe';
import { HighlightDirective } from '../directives/highlight.directive';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    RouterLink, 
    CategoryIconPipe, 
    HighlightDirective
  ],
  template: `
    <div class="dashboard-page animate-fade-in">
      <header class="header">
        <h1>Resumo Financeiro</h1>
        <p class="subtitle">Gerencie suas finanças pessoais com facilidade e controle total.</p>
      </header>

      <!-- Financial Cards Grid -->
      <section class="cards-grid">
        <div class="glass-panel card balance-card" appHighlight appHighlightColor="rgba(99, 102, 241, 0.3)">
          <div class="card-icon balance">
            <span class="icon-span">account_balance</span>
          </div>
          <div class="card-content">
            <span class="card-label">Saldo Atual</span>
            <h2 [class.negative]="financeService.balance() < 0">
              {{ financeService.balance() | currency:'BRL':'symbol':'1.2-2' }}
            </h2>
          </div>
        </div>

        <div class="glass-panel card income-card" appHighlight appHighlightColor="rgba(16, 185, 129, 0.3)">
          <div class="card-icon income">
            <span class="icon-span">trending_up</span>
          </div>
          <div class="card-content">
            <span class="card-label">Receitas</span>
            <h2>{{ financeService.totalIncome() | currency:'BRL':'symbol':'1.2-2' }}</h2>
          </div>
        </div>

        <div class="glass-panel card expense-card" appHighlight appHighlightColor="rgba(244, 63, 94, 0.3)">
          <div class="card-icon expense">
            <span class="icon-span">trending_down</span>
          </div>
          <div class="card-content">
            <span class="card-label">Despesas</span>
            <h2>{{ financeService.totalExpenses() | currency:'BRL':'symbol':'1.2-2' }}</h2>
          </div>
        </div>
      </section>

      <!-- Main Columns -->
      <div class="dashboard-layout">
        <!-- Transactions List -->
        <main class="transactions-section glass-panel">
          <div class="section-header">
            <h3>Histórico de Transações</h3>
            
            <!-- Filters -->
            <div class="filters">
              <button 
                (click)="setFilter('all')" 
                [class.active]="currentFilter() === 'all'" 
                class="filter-btn">Todas</button>
              <button 
                (click)="setFilter('income')" 
                [class.active]="currentFilter() === 'income'" 
                class="filter-btn income-filter">Receitas</button>
              <button 
                (click)="setFilter('expense')" 
                [class.active]="currentFilter() === 'expense'" 
                class="filter-btn expense-filter">Despesas</button>
            </div>
          </div>

          <!-- Transaction List -->
          <div class="transactions-list">
            @for (tx of filteredTransactions(); track tx.id) {
              <div class="transaction-item glass-panel-interactive">
                <div class="tx-left">
                  <div class="category-badge" [ngClass]="tx.type">
                    <span class="icon-span">{{ tx.category | categoryIcon }}</span>
                  </div>
                  <div class="tx-info">
                    <span class="tx-description">{{ tx.description }}</span>
                    <span class="tx-category">{{ tx.category }}</span>
                  </div>
                </div>
                
                <div class="tx-right">
                  <span class="tx-date">{{ tx.date | date:'dd/MM/yyyy' }}</span>
                  <span class="tx-amount" [ngClass]="tx.type">
                    {{ tx.type === 'income' ? '+' : '-' }} {{ tx.amount | currency:'BRL':'symbol':'1.2-2' }}
                  </span>
                  
                  <div class="tx-actions">
                    <a [routerLink]="['/transaction', tx.id]" class="action-btn edit-btn" title="Editar">
                      <span class="icon-span">edit</span>
                    </a>
                    <button (click)="deleteTx(tx.id)" class="action-btn delete-btn" title="Excluir">
                      <span class="icon-span">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            } @empty {
              <div class="empty-state">
                <span class="icon-span empty-icon">receipt_long</span>
                <p>Nenhuma transação encontrada.</p>
              </div>
            }
          </div>
        </main>

        <!-- Quick Add Transaction Form -->
        <aside class="form-section glass-panel">
          <h3>Nova Transação</h3>
          
          <form [formGroup]="txForm" (ngSubmit)="onSubmit()" class="tx-form">
            <div class="form-group">
              <label for="description">Descrição</label>
              <input 
                id="description" 
                type="text" 
                formControlName="description" 
                placeholder="Ex: Supermercado, Salário, etc." 
                class="glass-input" />
              @if (txForm.get('description')?.touched && txForm.get('description')?.invalid) {
                <span class="error-msg">A descrição é obrigatória (min. 3 caracteres).</span>
              }
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="amount">Valor (R$)</label>
                <input 
                  id="amount" 
                  type="number" 
                  formControlName="amount" 
                  placeholder="0,00" 
                  step="0.01" 
                  class="glass-input" />
                @if (txForm.get('amount')?.touched && txForm.get('amount')?.invalid) {
                  <span class="error-msg">Informe um valor válido maior que zero.</span>
                }
              </div>

              <div class="form-group">
                <label for="type">Tipo</label>
                <select id="type" formControlName="type" class="glass-input select-input">
                  <option value="income">Receita</option>
                  <option value="expense">Despesa</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label for="category">Categoria</label>
              <select id="category" formControlName="category" class="glass-input select-input">
                <option value="Alimentação">Alimentação</option>
                <option value="Trabalho">Trabalho</option>
                <option value="Entretenimento">Entretenimento</option>
                <option value="Saúde">Saúde</option>
                <option value="Lazer">Lazer</option>
                <option value="Transporte">Transporte</option>
                <option value="Moradia">Moradia</option>
                <option value="Educação">Educação</option>
                <option value="Outros">Outros</option>
              </select>
            </div>

            <div class="form-group">
              <label for="date">Data</label>
              <input 
                id="date" 
                type="date" 
                formControlName="date" 
                class="glass-input" />
              @if (txForm.get('date')?.touched && txForm.get('date')?.invalid) {
                <span class="error-msg">Selecione uma data válida.</span>
              }
            </div>

            <button type="submit" [disabled]="txForm.invalid" class="btn btn-primary w-full">
              <span class="icon-span">add</span>
              <span>Adicionar</span>
            </button>
          </form>
        </aside>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-page {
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

    /* Financial Cards Grid */
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }

    .card {
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .card-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 54px;
      height: 54px;
      border-radius: 50%;
    }

    .card-icon span {
      font-size: 28px;
    }

    .card-icon.balance {
      background: var(--primary-glow);
      color: var(--primary);
      box-shadow: 0 0 15px rgba(99, 102, 241, 0.2);
    }

    .card-icon.income {
      background: var(--success-glow);
      color: var(--success-text);
      box-shadow: 0 0 15px rgba(16, 185, 129, 0.2);
    }

    .card-icon.expense {
      background: var(--warning-glow);
      color: var(--warning-text);
      box-shadow: 0 0 15px rgba(244, 63, 94, 0.2);
    }

    .card-content {
      display: flex;
      flex-direction: column;
    }

    .card-label {
      font-size: 0.85rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 4px;
    }

    .card-content h2 {
      font-size: 1.8rem;
      margin: 0;
    }

    .negative {
      color: var(--warning-text);
    }

    /* Dashboard Layout Splits */
    .dashboard-layout {
      display: grid;
      grid-template-columns: 1.6fr 1fr;
      gap: 30px;
    }

    .transactions-section, .form-section {
      padding: 30px;
    }

    .transactions-section {
      min-height: 400px;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 15px;
      margin-bottom: 24px;
    }

    /* Filters styling */
    .filters {
      display: flex;
      background: rgba(255, 255, 255, 0.03);
      padding: 4px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-glass);
    }

    .filter-btn {
      padding: 6px 14px;
      background: transparent;
      border: none;
      color: var(--text-muted);
      font-size: 0.85rem;
      font-weight: 600;
      border-radius: 4px;
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .filter-btn:hover {
      color: var(--text-main);
    }

    .filter-btn.active {
      color: #fff;
      background: rgba(255, 255, 255, 0.08);
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }

    /* Transactions List */
    .transactions-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
      max-height: 500px;
      overflow-y: auto;
      padding-right: 4px;
    }

    .transaction-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      border-radius: var(--radius-md);
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-glass);
    }

    .tx-left {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .category-badge {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.04);
      color: var(--text-main);
    }

    .category-badge.income {
      background: var(--success-glow);
      color: var(--success-text);
      border: 1px solid rgba(16, 185, 129, 0.2);
    }

    .category-badge.expense {
      background: var(--warning-glow);
      color: var(--warning-text);
      border: 1px solid rgba(244, 63, 94, 0.2);
    }

    .tx-info {
      display: flex;
      flex-direction: column;
    }

    .tx-description {
      font-weight: 600;
      font-size: 0.95rem;
      color: var(--text-main);
    }

    .tx-category {
      font-size: 0.8rem;
      color: var(--text-muted);
      margin-top: 2px;
    }

    .tx-right {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .tx-date {
      font-size: 0.85rem;
      color: var(--text-muted);
    }

    .tx-amount {
      font-weight: 700;
      font-size: 1rem;
      min-width: 100px;
      text-align: right;
    }

    .tx-amount.income {
      color: var(--success-text);
    }

    .tx-amount.expense {
      color: var(--warning-text);
    }

    .tx-actions {
      display: flex;
      gap: 6px;
    }

    .action-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border-radius: var(--radius-sm);
      border: none;
      cursor: pointer;
      transition: all var(--transition-fast);
      text-decoration: none;
    }

    .edit-btn {
      background: rgba(255, 255, 255, 0.04);
      color: var(--text-secondary);
      border: 1px solid var(--border-glass);
    }

    .edit-btn:hover {
      background: var(--primary-glow);
      color: #fff;
      border-color: var(--primary);
    }

    .delete-btn {
      background: rgba(255, 255, 255, 0.04);
      color: var(--text-secondary);
      border: 1px solid var(--border-glass);
    }

    .delete-btn:hover {
      background: var(--warning-glow);
      color: var(--warning-text);
      border-color: var(--warning);
    }

    .action-btn span {
      font-size: 18px;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;
      color: var(--text-muted);
    }

    .empty-icon {
      font-size: 48px;
      margin-bottom: 12px;
      opacity: 0.5;
    }

    /* Forms */
    .form-section h3 {
      margin-bottom: 24px;
    }

    .tx-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 12px;
    }

    .form-group label {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--text-secondary);
    }

    .select-input {
      appearance: none;
      background-image: url("data:image/svg+xml;utf8,<svg fill='white' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/><path d='M0 0h24v24H0z' fill='none'/></svg>");
      background-repeat: no-repeat;
      background-position: right 12px center;
      padding-right: 36px;
    }

    .error-msg {
      font-size: 0.75rem;
      color: var(--warning-text);
      margin-top: 2px;
    }

    .w-full {
      width: 100%;
    }

    @media (max-width: 992px) {
      .dashboard-layout {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 576px) {
      .form-row {
        grid-template-columns: 1fr;
      }
      .tx-right {
        flex-direction: column;
        align-items: flex-end;
        gap: 8px;
      }
      .tx-date {
        display: none;
      }
    }
  `]
})
export class DashboardComponent {
  readonly financeService = inject(FinanceService);

  // Form definition
  readonly txForm = new FormGroup({
    description: new FormControl('', [Validators.required, Validators.minLength(3)]),
    amount: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
    type: new FormControl<'income' | 'expense'>('expense', [Validators.required]),
    category: new FormControl('Alimentação', [Validators.required]),
    date: new FormControl(new Date().toISOString().substring(0, 10), [Validators.required])
  });

  // Filter state
  readonly currentFilter = signal<'all' | 'income' | 'expense'>('all');

  // Computed transactions filter
  readonly filteredTransactions = computed(() => {
    const filter = this.currentFilter();
    const allTx = this.financeService.transactions();

    if (filter === 'all') {
      return allTx;
    }
    return allTx.filter(t => t.type === filter);
  });

  setFilter(filter: 'all' | 'income' | 'expense') {
    this.currentFilter.set(filter);
  }

  onSubmit() {
    if (this.txForm.invalid) return;

    const val = this.txForm.value;
    
    this.financeService.addTransaction({
      description: val.description || '',
      amount: val.amount || 0,
      type: val.type || 'expense',
      category: val.category || 'Outros',
      date: val.date || new Date().toISOString().substring(0, 10)
    });

    // Reset Form keeping dates and defaults
    this.txForm.reset({
      description: '',
      amount: null,
      type: 'expense',
      category: 'Alimentação',
      date: new Date().toISOString().substring(0, 10)
    });
  }

  deleteTx(id: string) {
    if (confirm('Tem certeza de que deseja excluir esta transação?')) {
      this.financeService.deleteTransaction(id);
    }
  }
}
