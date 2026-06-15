import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FinanceService, Transaction } from '../services/finance.service';
import { HighlightDirective } from '../directives/highlight.directive';

@Component({
  selector: 'app-transaction-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, HighlightDirective],
  template: `
    <div class="detail-page animate-fade-in">
      <header class="header">
        <a routerLink="/dashboard" class="back-link">
          <span class="icon-span">arrow_back</span>
          <span>Voltar ao Painel</span>
        </a>
        <h1>Detalhes da Transação</h1>
      </header>

      @if (transaction) {
        <main class="detail-container">
          <div class="glass-panel info-card" appHighlight appHighlightColor="rgba(99, 102, 241, 0.2)">
            <!-- Header display -->
            <div class="tx-summary-header" [class.income]="transaction.type === 'income'" [class.expense]="transaction.type === 'expense'">
              <div class="summary-icon">
                <span class="icon-span">{{ transaction.type === 'income' ? 'trending_up' : 'trending_down' }}</span>
              </div>
              <div class="summary-text">
                <h2>{{ transaction.amount | currency:'BRL':'symbol':'1.2-2' }}</h2>
                <p>{{ transaction.type === 'income' ? 'Receita' : 'Despesa' }} • {{ transaction.category }}</p>
              </div>
            </div>

            <!-- Form -->
            <form [formGroup]="editForm" (ngSubmit)="onSave()" class="edit-form">
              <div class="form-group">
                <label for="description">Descrição</label>
                <input 
                  id="description" 
                  type="text" 
                  formControlName="description" 
                  class="glass-input" />
                @if (editForm.get('description')?.touched && editForm.get('description')?.invalid) {
                  <span class="error-msg">A descrição é obrigatória (mínimo 3 caracteres).</span>
                }
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="amount">Valor (R$)</label>
                  <input 
                    id="amount" 
                    type="number" 
                    formControlName="amount" 
                    step="0.01" 
                    class="glass-input" />
                  @if (editForm.get('amount')?.touched && editForm.get('amount')?.invalid) {
                    <span class="error-msg">Informe um valor maior que zero.</span>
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
                @if (editForm.get('date')?.touched && editForm.get('date')?.invalid) {
                  <span class="error-msg">Selecione uma data válida.</span>
                }
              </div>

              <div class="form-group">
                <label for="notes">Notas / Observações (Opcional)</label>
                <textarea 
                  id="notes" 
                  formControlName="notes" 
                  rows="3" 
                  placeholder="Adicione detalhes adicionais aqui..." 
                  class="glass-input textarea-input"></textarea>
              </div>

              <!-- Action buttons -->
              <div class="form-actions-grid">
                <button type="submit" [disabled]="editForm.invalid" class="btn btn-primary">
                  <span class="icon-span">save</span>
                  <span>Salvar Alterações</span>
                </button>
                
                <button type="button" (click)="onDelete()" class="btn btn-danger">
                  <span class="icon-span">delete</span>
                  <span>Excluir Transação</span>
                </button>
              </div>
            </form>
          </div>
        </main>
      } @else {
        <div class="glass-panel not-found-card">
          <span class="icon-span warning-icon">warning</span>
          <h2>Transação Não Encontrada</h2>
          <p>A transação especificada não existe ou foi excluída.</p>
          <a routerLink="/dashboard" class="btn btn-primary mt-4">Voltar ao Painel</a>
        </div>
      }
    </div>
  `,
  styles: [`
    .detail-page {
      max-width: 800px;
      margin: 0 auto;
      padding: 0 20px 40px;
    }

    .header {
      margin-bottom: 30px;
    }

    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: var(--text-muted);
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      margin-bottom: 12px;
      transition: color var(--transition-fast);
    }

    .back-link:hover {
      color: var(--primary);
    }

    .back-link span {
      font-size: 18px;
    }

    .detail-container {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .info-card {
      padding: 30px;
    }

    /* Summary Header styling */
    .tx-summary-header {
      display: flex;
      align-items: center;
      gap: 20px;
      padding-bottom: 24px;
      border-bottom: 1px solid var(--border-glass);
      margin-bottom: 30px;
    }

    .summary-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 60px;
      height: 60px;
      border-radius: 50%;
    }

    .tx-summary-header.income .summary-icon {
      background: var(--success-glow);
      color: var(--success-text);
      box-shadow: 0 0 15px rgba(16, 185, 129, 0.2);
    }

    .tx-summary-header.expense .summary-icon {
      background: var(--warning-glow);
      color: var(--warning-text);
      box-shadow: 0 0 15px rgba(244, 63, 94, 0.2);
    }

    .summary-text h2 {
      font-size: 2.2rem;
      margin: 0;
      letter-spacing: -0.03em;
    }

    .tx-summary-header.expense h2 {
      color: var(--warning-text);
    }

    .tx-summary-header.income h2 {
      color: var(--success-text);
    }

    .summary-text p {
      color: var(--text-muted);
      font-size: 0.95rem;
      margin-top: 4px;
    }

    /* Edit Form */
    .edit-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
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

    .textarea-input {
      resize: vertical;
      font-family: inherit;
    }

    .error-msg {
      font-size: 0.75rem;
      color: var(--warning-text);
      margin-top: 2px;
    }

    .form-actions-grid {
      display: grid;
      grid-template-columns: 2fr 1.2fr;
      gap: 16px;
      margin-top: 15px;
    }

    /* Not Found screen */
    .not-found-card {
      padding: 50px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }

    .warning-icon {
      font-size: 60px;
      color: var(--warning-text);
      margin-bottom: 20px;
    }

    .not-found-card p {
      color: var(--text-muted);
      margin: 8px 0 24px;
    }

    .mt-4 {
      margin-top: 16px;
    }

    @media (max-width: 576px) {
      .form-row {
        grid-template-columns: 1fr;
      }
      .form-actions-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class TransactionDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly financeService = inject(FinanceService);

  transaction?: Transaction;
  editForm!: FormGroup;

  ngOnInit() {
    // Retrieve parameter from routing context
    const txId = this.route.snapshot.paramMap.get('id');
    if (txId) {
      this.transaction = this.financeService.getTransactionById(txId);
      if (this.transaction) {
        this.initForm(this.transaction);
      }
    }
  }

  private initForm(tx: Transaction) {
    this.editForm = new FormGroup({
      description: new FormControl(tx.description, [Validators.required, Validators.minLength(3)]),
      amount: new FormControl(tx.amount, [Validators.required, Validators.min(0.01)]),
      type: new FormControl(tx.type, [Validators.required]),
      category: new FormControl(tx.category, [Validators.required]),
      date: new FormControl(tx.date, [Validators.required]),
      notes: new FormControl(tx.notes || '')
    });
  }

  onSave() {
    if (this.editForm.invalid || !this.transaction) return;

    const val = this.editForm.value;
    
    this.financeService.updateTransaction({
      id: this.transaction.id,
      description: val.description || '',
      amount: val.amount || 0,
      type: val.type || 'expense',
      category: val.category || 'Outros',
      date: val.date || '',
      notes: val.notes || ''
    });

    this.router.navigate(['/dashboard']);
  }

  onDelete() {
    if (!this.transaction) return;

    if (confirm('Tem certeza de que deseja excluir permanentemente esta transação?')) {
      this.financeService.deleteTransaction(this.transaction.id);
      this.router.navigate(['/dashboard']);
    }
  }
}
