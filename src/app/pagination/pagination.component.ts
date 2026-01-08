import { Component } from '@angular/core';
import { Order } from '../interfaces/order';

@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss'
})
export class PaginationComponent {
  page: number = 1; // Página atual
  pageSize: number = 3; // Itens por página

  orders: Order[] = [
    { id: 1, client: 'Hambúrguer de Siri', status: 'Pendente' },
    { id: 2, client: 'Batata do Siri Cascudo', status: 'Preparando' },
    { id: 3, client: 'Refrigerante de Alga', status: 'Pronto' },
    { id: 4, client: 'Combo Bob Esponja', status: 'Pendente' },
    { id: 5, client: 'Combo Patrick', status: 'Preparando' },
    { id: 6, client: 'Hambúrguer Duplo de Siri', status: 'Pronto' },
    { id: 7, client: 'Hambúrguer de Siri sem Picles', status: 'Pendente' },
    { id: 8, client: 'Porção de Anéis de Lula', status: 'Preparando' },
    { id: 9, client: 'Milkshake de Coral', status: 'Pronto' },
    { id: 10, client: 'Salada de Algas', status: 'Pendente' },
    { id: 11, client: 'Hambúrguer de Siri Picante', status: 'Preparando' },
    { id: 12, client: 'Combo Lula Molusco', status: 'Pronto' },
    { id: 13, client: 'Batata Extra Crocante', status: 'Pendente' },
    { id: 14, client: 'Suco de Água-Viva', status: 'Preparando' },
    { id: 15, client: 'Hambúrguer de Siri com Queijo', status: 'Pronto' },
    { id: 16, client: 'Combo Sr. Siriguejo', status: 'Pendente' },
    { id: 17, client: 'Refrigerante Tamanho Gigante', status: 'Preparando' },
    { id: 18, client: 'Hambúrguer de Siri com Molho Especial', status: 'Pronto' },
    { id: 19, client: 'Sobremesa de Algas Doces', status: 'Pendente' },
    { id: 20, client: 'Combo Fundo do Mar', status: 'Preparando' }
  ];

  totalPages(): number { // Função que vai calcular a quantidade total de páginas
    let pages = 0; // Contador que vai retornar quantas páginas essa paginação vai conter
    let totalItens = this.orders.length; // Quantidade total de itens retornados da api

    while (totalItens > 0) {
      pages++; // Acrescenta um no contador de páginas toda vez que entra no while 
      totalItens -= this.pageSize; // A quantidade total de itens recebe ela mesma menos a quantidade de itens por página
    }

    return pages === 0 ? 1 : pages;
  }

  pagedOrders() { // Função que vai definir quais itens aparecerão na tela
    let start: number = 0; // Este é o valor onde define a partir de qual índice o array orders vai ser utilizado e as informações serão mostradas deste indice em diante. Começa em 0 porque arrays tem seu índice iniciado em 0.

    let i: number = 1; // É um contador de páginas. Começa com 1 porque foi definido que a página inicial era a página 1 na variável global page: number = 1

    while (i < this.page) { // Laço para chegar na página atual em que estiver e definir a partir de qual índice as informações serão mostradas

      // O valor inicial dos dados que vão aparecer vai aumentando na razão do pageSize conforme o while vai rodando
      // Ex: pageSize = 3
      // página 1: start = 0
      // página 2: start = 3
      // página 3: start = 6
      start += this.pageSize;

      i++; // Passa para a próxima página
    }

    // Índice final de onde as informações serão pegas no array orders
    // Se start=10 e pageSize=5, end=15.
    const end = start + this.pageSize;

    // Slice: Ele cria um novo array com os itens do start até antes do end.
    // start é **********inclusivo**********
    // end é **********exclusivo**********
    // Ele não altera o array original orders.

    // EXEMPLO RÁPIDO
    // pageSize = 3
    // page = 2
    // orders = [2,4,1,8,3,9,6,5,6,5,2,4,1,8,3,9]
    // O while vai calcular:
    // página 2 => start = 3; porque se são três itens por página, na página 2 os três primeiros itens já foram mostrados e vamos iniciar a partir do item de valor 8 no array orders
    // end = índice 6
    // slice(3, 6) retorna [8,3,9] (índices 3, 4, 5)
    // o arr continua igual.
    return this.orders.slice(start, end);
  }

  pages(): number[] { // Lista de páginas para renderizar os botões
    const result: number[] = []; // Array que vai armazenar os botões que vão aparecer na paginação

    let p = 1; // Variável de incremento e para adicionar os valores no array result

    while (p <= this.totalPages()) {
      result.push(p);
      p++;
    }

    return result; // Retorna o array com a quantidade de botões da paginação
  }

  goToPage(p: number): void { // Função que faz a navegação de páginas e recebe uma variável p que é a página a ser navegada
    if (p < 1 || p > this.totalPages()) {
      return;
    }

    this.page = p; // Faz com que a variável que contem o valor da página atual, receba a página vinda do argumento da função
  }

  fixPage(): void { // Função que deve ser utilizada quando houver algum filtro, quando adicionado algum pedido ou quando excluído. Essa função reajusta as páginas
    const totalPages = this.totalPages(); // Pega a quantidade total de páginas

    if (this.page > totalPages) { // Verifica se a página em que está é maior que a última página
      this.page = totalPages; // Se a condição for verdadeira, a página vai receber a última página disponível
    }

    if (this.page < 1) { // Se por algum motivo a página for para 0, vai receber o valor 1 para retornar a página inicial
      this.page = 1;
    }
  }
}
