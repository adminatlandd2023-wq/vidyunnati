import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-welcome',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="splash-screen">
      <div class="splash-aura"></div>
      <div class="splash-content">
        <div class="splash-symbol">V</div>
        <div class="splash-wordmark">VIDYUNNATI</div>
        <p>Elevate lives through the power of shared knowledge.</p>
        <div class="splash-progress"><span></span></div>
      </div>
    </main>
  `,
  styles: [`
    .splash-screen{min-height:100vh;background:#0b090d;display:grid;place-items:center;overflow:hidden;position:relative;color:#fff}
    .splash-aura{position:absolute;width:580px;height:580px;border-radius:50%;background:radial-gradient(circle,rgba(215,52,112,.22),rgba(125,35,87,.07) 44%,transparent 70%);animation:aura 2.4s ease both}
    .splash-content{position:relative;text-align:center;animation:rise .9s ease both}
    .splash-symbol{width:58px;height:58px;border-radius:18px;background:linear-gradient(145deg,#f17ba7,#8e2857);display:grid;place-items:center;margin:0 auto 25px;font:800 31px Manrope,sans-serif;box-shadow:0 0 50px rgba(237,79,137,.25)}
    .splash-wordmark{font:800 clamp(21px,4vw,30px) Manrope,sans-serif;letter-spacing:.2em}.splash-wordmark span{color:#f15a8f}
    .splash-content p{color:#a397a5;font-size:12px;letter-spacing:.06em;margin:18px 0 32px}
    .splash-progress{height:2px;width:180px;background:rgba(255,255,255,.1);margin:auto;overflow:hidden}.splash-progress span{display:block;width:35%;height:100%;background:#ef5c91;animation:progress 1.45s ease forwards}
    @keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}@keyframes aura{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}}@keyframes progress{to{width:100%}}
  `]
})
export class WelcomeComponent implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  private timer?: number;

  ngOnInit(): void {
    if (!this.auth.isAuthenticated()) {
      void this.router.navigateByUrl('/login');
      return;
    }
    this.timer = window.setTimeout(() => void this.router.navigateByUrl('/dashboard'), 1600);
  }

  ngOnDestroy(): void {
    if (this.timer !== undefined) window.clearTimeout(this.timer);
  }
}
