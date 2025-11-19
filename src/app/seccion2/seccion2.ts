import { Component,signal } from '@angular/core';

type Card = {
  title: string;
  description: string;
  img: string; // ruta relativa desde /src (por ejemplo: 'assets/cards/card1.jpg')
  href?: string;
};


@Component({
  selector: 'app-seccion2',
  imports: [],
  templateUrl: './seccion2.html',
  styleUrl: './seccion2.css',
})
export class Seccion2 {
 readonly cards = signal<Card[]>([
    {
      title: 'International Shipping',
      description:
        'We manage global shipping from origin to destination, providing both air and sea freight options to suit your timeline and budget.',
      img: '1.png',
      href: '/services/international-shipping',
    },
    {
      title: 'Warehousing & Distribution',
      description:
        'Our strategically located warehouses ensure fast, secure storage and distribution of your products. With flexible storage options.',
      img: '2.png',
      href: '/services/warehousing',
    },
    {
      title: 'Last-Mile Delivery',
      description:
        'Our reliable last-mile delivery service ensures that your products reach the final destination efficiently, providing tracking and real-time updates.',
      img: '3.png',
      href: '/services/last-mile',
    },
    {
      title: 'Supply Chain Optimization',
      description:
        'Our expert team analyzes and improves your supply chain, reducing costs, minimizing delays and increasing resilience.',
      img: '3.png',
      href: '/services/supply-chain',
    },
  ]);
}

