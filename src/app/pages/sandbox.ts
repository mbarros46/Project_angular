import { Component, signal, computed, effect, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from '../directives/highlight.directive';

@Component({
  selector: 'app-sandbox',
  standalone: true,
  imports: [CommonModule, HighlightDirective],
  template: `
    <div class="sandbox-page animate-fade-in">
      <header class="header">
        <h1>Laboratório de Aprendizado</h1>
        <p class="subtitle">Experimente e veja os conceitos fundamentais do Angular funcionando em tempo real.</p>
      </header>

      <div class="sandbox-grid">
        <!-- 1. Signals API Card -->
        <section class="sandbox-card glass-panel">
          <div class="card-header">
            <span class="badge">Novo</span>
            <h3>1. Reatividade com Signals</h3>
          </div>
          <p class="card-desc">Signals gerenciam o estado do aplicativo com altíssima performance. Veja como o valor computado e os efeitos reagem instantaneamente.</p>
          
          <div class="demo-box signal-demo">
            <div class="counters">
              <div class="counter-box">
                <span class="counter-label">Signal (Contador)</span>
                <div class="counter-val">{{ count() }}</div>
              </div>
              <div class="counter-box accent-box">
                <span class="counter-label">Computed (Dobro)</span>
                <div class="counter-val">{{ doubleCount() }}</div>
              </div>
            </div>

            <div class="controls">
              <button (click)="decrement()" class="btn btn-secondary btn-small">
                <span class="icon-span">remove</span>
              </button>
              <button (click)="reset()" class="btn btn-secondary btn-small">Reset</button>
              <button (click)="increment()" class="btn btn-primary btn-small">
                <span class="icon-span">add</span>
              </button>
            </div>

            <!-- Effect Logger -->
            <div class="effect-logger">
              <span class="log-title">Histórico de Efeitos (effect()):</span>
              <div class="log-lines">
                @for (log of effectLogs(); track $index) {
                  <div class="log-line">
                    <span class="time">{{ log.time }}</span>: 
                    <span class="msg">{{ log.msg }}</span>
                  </div>
                }
              </div>
            </div>
          </div>
        </section>

        <!-- 2. Modern Control Flow Card -->
        <section class="sandbox-card glass-panel">
          <div class="card-header">
            <span class="badge">Decorador @</span>
            <h3>2. Fluxo de Controle Moderno</h3>
          </div>
          <p class="card-desc">O Angular utiliza os blocos <code>&#64;if</code> e <code>&#64;for</code> diretamente no template HTML, eliminando a necessidade de diretivas estruturais antigas.</p>

          <div class="demo-box flow-demo">
            <div class="toggle-control">
              <label class="switch-label">
                <input type="checkbox" [checked]="showList()" (change)="toggleList()" />
                <span>Exibir Lista de Frameworks</span>
              </label>
            </div>

            <!-- Modern @if control flow -->
            @if (showList()) {
              <div class="framework-list">
                <!-- Modern @for control flow -->
                @for (fw of frameworks(); track fw) {
                  <div class="framework-item">
                    <span class="icon-span fw-check">check_circle</span>
                    <span>{{ fw }}</span>
                  </div>
                } @empty {
                  <p class="empty-list-msg">A lista está vazia!</p>
                }
              </div>
              
              <div class="flow-controls">
                <button (click)="addFramework()" class="btn btn-secondary btn-mini">
                  <span class="icon-span">add</span> Adicionar Framework
                </button>
                <button (click)="clearFrameworks()" class="btn btn-danger btn-mini">
                  Limpar
                </button>
              </div>
            } @else {
              <div class="hidden-state">
                <span class="icon-span eye-icon">visibility_off</span>
                <p>Lista oculta. Ative o interruptor acima para visualizá-la.</p>
              </div>
            }
          </div>
        </section>

        <!-- 3. Dynamic Pipes Card -->
        <section class="sandbox-card glass-panel">
          <div class="card-header">
            <span class="badge">Modificador |</span>
            <h3>3. Filtros com Pipes</h3>
          </div>
          <p class="card-desc">Pipes transformam a exibição dos dados diretamente no HTML sem alterar o valor original no TypeScript. Digite algo abaixo:</p>

          <div class="demo-box pipe-demo">
            <div class="form-group">
              <label for="text-input">Digite um texto ou número:</label>
              <input 
                id="text-input" 
                type="text" 
                [value]="pipeInput()" 
                (input)="updatePipeInput($event)"
                placeholder="Ex: angular e muito legal" 
                class="glass-input" />
            </div>

            <table class="pipe-table">
              <thead>
                <tr>
                  <th>Filtro Pipe</th>
                  <th>Visualização Convertida</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>| uppercase</code></td>
                  <td class="pipe-result">{{ pipeInput() | uppercase }}</td>
                </tr>
                <tr>
                  <td><code>| lowercase</code></td>
                  <td class="pipe-result">{{ pipeInput() | lowercase }}</td>
                </tr>
                <tr>
                  <td><code>| titlecase</code></td>
                  <td class="pipe-result">{{ pipeInput() | titlecase }}</td>
                </tr>
                <tr>
                  <td><code>| currency:'BRL'</code></td>
                  <td class="pipe-result">
                    {{ (toNumber(pipeInput()) || 0) | currency:'BRL' }}
                  </td>
                </tr>
                <tr>
                  <td><code>| date:'fullDate'</code></td>
                  <td class="pipe-result">{{ today | date:'fullDate':'':'pt-BR' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- 4. Custom Directives Card -->
        <section class="sandbox-card glass-panel">
          <div class="card-header">
            <span class="badge">Seletor []</span>
            <h3>4. Diretivas Personalizadas</h3>
          </div>
          <p class="card-desc">Diretivas estendem o comportamento do HTML. Mova o mouse sobre a caixa abaixo para ver nossa diretiva <code>appHighlight</code> em ação.</p>

          <div class="demo-box directive-demo">
            <!-- Custom Directive Application -->
            <div 
              appHighlight 
              [appHighlightColor]="glowColor()"
              class="interactive-box glass-panel">
              <span class="icon-span box-icon">mouse</span>
              <p>Passe o mouse aqui!</p>
              <span class="color-note">Brilho atual: {{ glowColor() }}</span>
            </div>

            <div class="color-picker-box">
              <label>Escolha a cor do brilho:</label>
              <div class="color-options">
                <button 
                  (click)="setGlowColor('rgba(99, 102, 241, 0.4)')"
                  [class.active]="glowColor() === 'rgba(99, 102, 241, 0.4)'"
                  class="color-btn indigo"></button>
                <button 
                  (click)="setGlowColor('rgba(217, 70, 239, 0.4)')"
                  [class.active]="glowColor() === 'rgba(217, 70, 239, 0.4)'"
                  class="color-btn pink"></button>
                <button 
                  (click)="setGlowColor('rgba(16, 185, 129, 0.4)')"
                  [class.active]="glowColor() === 'rgba(16, 185, 129, 0.4)'"
                  class="color-btn green"></button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .sandbox-page {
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

    /* Grid Layout for Cards */
    .sandbox-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
      gap: 30px;
    }

    .sandbox-card {
      padding: 30px;
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .card-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
    }

    .badge {
      font-size: 0.75rem;
      font-weight: 700;
      padding: 4px 8px;
      border-radius: 4px;
      background: var(--primary-glow);
      color: var(--text-main);
      border: 1px solid var(--border-glass-focus);
    }

    .card-desc {
      color: var(--text-muted);
      font-size: 0.92rem;
      line-height: 1.5;
      margin-bottom: 24px;
    }

    .demo-box {
      background: rgba(0, 0, 0, 0.2);
      border: 1px solid var(--border-glass);
      border-radius: var(--radius-md);
      padding: 20px;
      margin-top: auto;
      min-height: 250px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    /* 1. Signals Demo styles */
    .counters {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 20px;
    }

    .counter-box {
      text-align: center;
      padding: 16px;
      border-radius: var(--radius-sm);
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-glass);
    }

    .accent-box {
      border-color: var(--secondary-glow);
      background: rgba(217, 70, 239, 0.02);
    }

    .counter-label {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .counter-val {
      font-size: 2.2rem;
      font-weight: 800;
      margin-top: 4px;
      font-family: var(--font-display);
    }

    .accent-box .counter-val {
      color: var(--secondary);
    }

    .controls {
      display: flex;
      justify-content: center;
      gap: 12px;
      margin-bottom: 20px;
    }

    .btn-small {
      padding: 8px 16px;
      font-size: 0.9rem;
      border-radius: var(--radius-sm);
    }

    .effect-logger {
      background: #050608;
      border-radius: var(--radius-sm);
      padding: 12px;
      font-family: monospace;
      font-size: 0.8rem;
      border: 1px solid rgba(255, 255, 255, 0.04);
    }

    .log-title {
      color: var(--primary);
      display: block;
      margin-bottom: 6px;
      font-weight: bold;
    }

    .log-lines {
      max-height: 80px;
      overflow-y: auto;
      display: flex;
      flex-direction: column-reverse;
      gap: 4px;
    }

    .log-line {
      color: var(--text-secondary);
    }

    .log-line .time {
      color: var(--text-muted);
    }

    /* 2. Control Flow Demo styles */
    .toggle-control {
      margin-bottom: 20px;
    }

    .switch-label {
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
    }

    .switch-label input {
      width: 18px;
      height: 18px;
      accent-color: var(--primary);
    }

    .framework-list {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 20px;
    }

    .framework-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border-glass);
      border-radius: var(--radius-sm);
    }

    .fw-check {
      color: var(--success-text);
      font-size: 18px;
    }

    .flow-controls {
      display: flex;
      gap: 10px;
    }

    .btn-mini {
      padding: 8px 12px;
      font-size: 0.82rem;
      border-radius: 6px;
    }

    .hidden-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px;
      color: var(--text-muted);
    }

    .eye-icon {
      font-size: 36px;
      margin-bottom: 10px;
      opacity: 0.4;
    }

    /* 3. Pipe Demo styles */
    .form-group {
      margin-bottom: 16px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .form-group label {
      font-size: 0.85rem;
      color: var(--text-secondary);
    }

    .pipe-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.88rem;
    }

    .pipe-table th, .pipe-table td {
      padding: 8px 12px;
      text-align: left;
    }

    .pipe-table th {
      border-bottom: 1px solid var(--border-glass);
      color: var(--text-muted);
      font-weight: 600;
    }

    .pipe-table td {
      border-bottom: 1px solid rgba(255, 255, 255, 0.02);
    }

    .pipe-table code {
      background: rgba(255, 255, 255, 0.05);
      padding: 2px 6px;
      border-radius: 4px;
      color: var(--secondary);
    }

    .pipe-result {
      font-weight: 500;
    }

    /* 4. Directive Demo styles */
    .directive-demo {
      align-items: center;
      gap: 20px;
    }

    .interactive-box {
      width: 100%;
      padding: 30px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      cursor: pointer;
    }

    .box-icon {
      font-size: 32px;
      color: var(--primary);
    }

    .color-note {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .color-picker-box {
      width: 100%;
    }

    .color-picker-box label {
      display: block;
      font-size: 0.85rem;
      color: var(--text-muted);
      margin-bottom: 10px;
      text-align: center;
    }

    .color-options {
      display: flex;
      justify-content: center;
      gap: 12px;
    }

    .color-btn {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 2px solid transparent;
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .color-btn.active {
      transform: scale(1.2);
      border-color: #fff;
    }

    .color-btn.indigo { background: var(--primary); }
    .color-btn.pink { background: var(--secondary); }
    .color-btn.green { background: var(--success); }

    @media (max-width: 768px) {
      .sandbox-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class SandboxComponent {
  // Signals State
  readonly count = signal<number>(0);
  readonly doubleCount = computed(() => this.count() * 2);
  readonly effectLogs = signal<{ time: string, msg: string }[]>([]);

  // Control Flow State
  readonly showList = signal<boolean>(true);
  readonly frameworks = signal<string[]>(['Angular', 'React', 'Vue', 'Svelte']);

  // Pipe State
  readonly pipeInput = signal<string>('angular e muito legal');
  readonly today = new Date();

  // Directive State
  readonly glowColor = signal<string>('rgba(99, 102, 241, 0.4)');

  constructor() {
    // Registering an effect that logs whenever the count changes
    effect(() => {
      const current = this.count();
      const timeStr = new Date().toTimeString().split(' ')[0];
      
      // Update logs signal array
      this.effectLogs.update(prev => [
        { time: timeStr, msg: `Contador mudou para: ${current} (o dobro é ${current * 2})` },
        ...prev.slice(0, 19) // Keep last 20 logs
      ]);
    });
  }

  // Counter Actions
  increment() {
    this.count.update(c => c + 1);
  }

  decrement() {
    this.count.update(c => c - 1);
  }

  reset() {
    this.count.set(0);
  }

  // Control Flow Actions
  toggleList() {
    this.showList.update(val => !val);
  }

  addFramework() {
    const list = ['SolidJS', 'Qwik', 'Astro', 'Ember', 'AlpineJS'];
    const nextFw = list[Math.floor(Math.random() * list.length)];
    if (!this.frameworks().includes(nextFw)) {
      this.frameworks.update(prev => [...prev, nextFw]);
    }
  }

  clearFrameworks() {
    this.frameworks.set([]);
  }

  // Pipe helper
  updatePipeInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.pipeInput.set(target.value);
  }

  toNumber(val: string): number {
    const cleaned = parseFloat(val.replace(/[^0-9.-]+/g, ''));
    return isNaN(cleaned) ? 0 : cleaned;
  }

  // Directive Actions
  setGlowColor(color: string) {
    this.glowColor.set(color);
  }
}
