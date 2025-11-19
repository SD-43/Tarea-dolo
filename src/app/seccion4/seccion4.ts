import { Component, signal } from '@angular/core';

type Feature = {
  title: string;
  description: string;
  href?: string;
};

@Component({
  selector: 'app-seccion4',
  imports: [],
  templateUrl: './seccion4.html',
  styleUrl: './seccion4.css',
})
export class Seccion4 {
readonly features = signal<Feature[]>([
    {
      title: 'Real-Time Tracking',
      description: 'Stay up-to-date with your shipments from pick-up to delivery.',
      href: '#',
    },
    {
      title: 'Data Analytics',
      description: 'Gain insights into your supply chain, identify bottlenecks, and make data-driven decisions.',
      href: '#',
    },
    {
      title: 'Automated Updates',
      description: 'Receive timely notifications about your shipments, including expected delivery times and delays.',
      href: '#',
    },
    {
      title: 'Secure Portal',
      description: 'Access your account anytime with our secure online portal for booking, managing, and tracking shipments.',
      href: '#',
    },
  ]);
}
