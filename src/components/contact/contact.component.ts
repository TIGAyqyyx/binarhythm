import { Component, ChangeDetectionStrategy, signal, inject, computed, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="relative py-12 lg:py-24 overflow-hidden">
      <!-- Dynamic Background -->
      <div class="absolute inset-0 z-0 pointer-events-none">
         @for (img of backgroundImages; track img; let i = $index) {
          <div class="absolute inset-0 transition-opacity duration-[2500ms] ease-in-out"
               [class.opacity-0]="currentImageIndex() !== i"
               [class.opacity-100]="currentImageIndex() === i">
             <img [src]="img" class="w-full h-full object-cover animate-slow-zoom" alt="Contact Background">
          </div>
         }
         <div class="absolute inset-0 bg-white/70 backdrop-blur-[3px]"></div>
         <div class="absolute inset-0 bg-gradient-to-b from-transparent via-white/80 to-white"></div>
      </div>
      
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div class="text-center mb-8 lg:mb-16">
          <h2 class="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 tracking-tight drop-shadow-sm">{{ texts().headline }}</h2>
          <p class="text-slate-600 text-lg max-w-xl mx-auto font-medium">{{ texts().subhead }}</p>
        </div>

        <div class="bg-white/60 backdrop-blur-xl rounded-[2.5rem] shadow-2xl shadow-slate-200/50 p-8 md:p-12 border border-white relative overflow-hidden flex flex-col items-center">
          
          <!-- Phone Number -->
          <div class="text-center mb-12 relative group">
             <h3 class="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">{{ texts().phoneLabel }}</h3>
             <div class="flex items-center justify-center gap-4">
               <a href="tel:972-666-0771" class="text-3xl md:text-5xl font-display font-bold text-slate-900 hover:text-indigo-600 transition-colors flex items-center gap-3">
                  <svg class="w-8 h-8 md:w-10 md:h-10 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  972-666-0771
               </a>
               <button (click)="copyPhone()" class="p-2 rounded-full bg-slate-100 hover:bg-indigo-100 text-slate-500 hover:text-indigo-600 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100" [attr.aria-label]="texts().copyLabel">
                  @if (copied()) {
                    <svg class="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                  } @else {
                    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                  }
               </button>
             </div>
             @if (copied()) {
                <span class="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md animate-fade-in-up">{{ texts().copied }}</span>
             }
          </div>

          <!-- QR Codes Grid -->
          <div class="w-full">
             <div class="text-center mb-8">
               <h3 class="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">{{ texts().scanLabel }}</h3>
               <p class="text-xs text-slate-400 font-medium">{{ texts().clickHint }}</p>
             </div>
             <div class="flex flex-wrap justify-center gap-8 md:gap-12">
                @for (qr of qrCodes; track $index) {
                   <div class="flex flex-col items-center gap-3 group perspective-1000 cursor-pointer" (click)="enlargeQr(qr)">
                      <div class="w-48 h-48 md:w-56 md:h-56 rounded-2xl bg-white p-2 shadow-lg border border-slate-100 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-y-12 group-hover:shadow-2xl flex items-center justify-center overflow-hidden relative">
                         <div class="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"></div>
                         <img [src]="qr" class="w-full h-full object-contain rounded-xl" alt="QR Code">
                      </div>
                   </div>
                }
             </div>
          </div>
          
        </div>

      </div>

      <!-- Enlarged QR Modal -->
      @if (selectedQr()) {
        <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in" (click)="closeEnlarged()">
           <div class="relative bg-white p-3 rounded-3xl shadow-2xl max-w-sm w-full animate-scale-in" (click)="$event.stopPropagation()">
              <button (click)="closeEnlarged()" class="absolute top-4 right-4 p-2 rounded-full bg-black/5 hover:bg-black/10 text-slate-500 transition-colors z-10">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <div class="aspect-square w-full relative bg-white rounded-2xl overflow-hidden">
                 <img [src]="selectedQr()" class="w-full h-full object-contain" alt="Enlarged QR Code">
              </div>
              <p class="text-center text-slate-500 text-sm py-3 font-medium">{{ texts().saveHint }}</p>
           </div>
        </div>
      }
    </section>
  `,
  styles: [`
    @keyframes slow-zoom {
      0% { transform: scale(1); }
      100% { transform: scale(1.15); }
    }
    .animate-slow-zoom {
      animation: slow-zoom 20s linear infinite alternate;
    }
    @keyframes fade-in-up {
      from { opacity: 0; transform: translate(-50%, 10px); }
      to { opacity: 1; transform: translate(-50%, 0); }
    }
    .animate-fade-in-up {
      animation: fade-in-up 0.3s ease-out forwards;
    }
    .perspective-1000 { perspective: 1000px; }
    .rotate-y-12 { transform: rotateY(12deg); }
    @keyframes fade-in {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .animate-fade-in {
      animation: fade-in 0.2s ease-out forwards;
    }
    @keyframes scale-in {
      from { transform: scale(0.9); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    .animate-scale-in {
      animation: scale-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
  `]
})
export class ContactComponent implements OnInit, OnDestroy {
  langService = inject(LanguageService);
  
  backgroundImages = [
    'assets/picture/br/5.png',
    'assets/picture/br/3.png',
    'assets/picture/br/6.png'
  ];
  currentImageIndex = signal(0);
  private intervalId: any;

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.currentImageIndex.update(i => (i + 1) % this.backgroundImages.length);
    }, 10000);
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  texts = computed(() => {
    const isEn = this.langService.currentLang() === 'en';
    return {
      headline: isEn ? 'Get In Touch' : '联系我们',
      subhead: isEn ? 'Ready to transform your business? Connect with us.' : '准备好实现业务蜕变了吗？与我们取得联系。',
      phoneLabel: isEn ? 'Call Us' : '致电我们',
      scanLabel: isEn ? 'Scan to Connect' : '扫码联系',
      copyLabel: isEn ? 'Copy Phone Number' : '复制电话号码',
      copied: isEn ? 'Copied!' : '已复制！',
      saveHint: isEn ? 'Long press to save image' : '长按保存图片',
      clickHint: isEn ? '(Tap to enlarge)' : '(点击放大)'
    };
  });

  copied = signal(false);
  selectedQr = signal<string | null>(null);

  copyPhone() {
    navigator.clipboard.writeText('972-666-0771').then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    });
  }

  enlargeQr(qr: string) {
    this.selectedQr.set(qr);
    document.body.style.overflow = 'hidden';
  }

  closeEnlarged() {
    this.selectedQr.set(null);
    document.body.style.overflow = '';
  }

  qrCodes = [
    'assets/picture/mikev.jpg',

  ];
}
