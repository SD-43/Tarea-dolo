import { Component, signal } from '@angular/core';

type NavLink = { label: string; path: string };
type NavAction = { label: string; path: string; variant: 'primary' | 'outline' };

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
})
export class Navbar {
  readonly navLinks = signal<NavLink[]>([
    { label: 'About us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Our Approach', path: '/approach' },
    { label: 'Technology', path: '/technology' },
  ]);

  readonly actions = signal<NavAction[]>([
    { label: 'Contact Us', path: '/contact', variant: 'primary' },
    { label: 'Sign In', path: '/signin', variant: 'outline' },
  ]);
}
