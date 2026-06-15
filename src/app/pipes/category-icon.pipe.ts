import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'categoryIcon',
  standalone: true
})
export class CategoryIconPipe implements PipeTransform {
  transform(category: string): string {
    const sanitized = category.toLowerCase().trim();
    
    switch (sanitized) {
      case 'alimentação':
      case 'comida':
      case 'restaurante':
        return 'restaurant';
      case 'trabalho':
      case 'salário':
      case 'job':
        return 'work';
      case 'entretenimento':
      case 'netflix':
      case 'cinema':
        return 'movie';
      case 'saúde':
      case 'farmácia':
      case 'academia':
        return 'favorite';
      case 'lazer':
      case 'viagem':
      case 'festa':
        return 'sports_esports';
      case 'transporte':
      case 'combustível':
      case 'uber':
        return 'directions_car';
      case 'moradia':
      case 'aluguel':
      case 'luz':
        return 'home';
      case 'educação':
      case 'livros':
      case 'curso':
        return 'school';
      default:
        return 'payments';
    }
  }
}
