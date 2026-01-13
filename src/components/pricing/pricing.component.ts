import { Component, ChangeDetectionStrategy, inject, computed, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

interface PackageDetailItem {
  name: string;
  included: boolean;
}

interface PackageSection {
  title: string;
  items?: string[];
  subSections?: {
    title: string;
    items: PackageDetailItem[];
  }[];
}

interface PricingPackage {
  id: string;
  name: string;
  description: string;
  isPopular?: boolean;
  isTrial?: boolean;
  sections: PackageSection[];
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="pricing" class="relative py-12 lg:py-24 overflow-hidden">
      <!-- Dynamic Background -->
      <div class="absolute inset-0 z-0 pointer-events-none">
         @for (img of backgroundImages; track img; let i = $index) {
          <div class="absolute inset-0 transition-opacity duration-[2500ms] ease-in-out"
               [class.opacity-0]="currentImageIndex() !== i"
               [class.opacity-100]="currentImageIndex() === i">
             <img [src]="img" class="w-full h-full object-cover animate-slow-zoom" alt="Sky Background">
          </div>
         }
         <div class="absolute inset-0 bg-slate-50/80 backdrop-blur-[2px]"></div>
         <div class="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-slate-50/80"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div class="text-center max-w-3xl mx-auto mb-10 lg:mb-20">
          <div class="inline-block mb-3">
             <h2 class="text-indigo-600 font-bold tracking-wide uppercase text-xs px-3 py-1 bg-white/80 rounded-full border border-indigo-100 shadow-sm">
                {{ texts().label }}
             </h2>
          </div>
          <h3 class="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 tracking-tight drop-shadow-sm">{{ texts().headline }}</h3>
          <p class="text-slate-600 text-lg font-medium">{{ texts().subhead }}</p>
        </div>

        <div class="grid lg:grid-cols-3 gap-8 items-stretch">
          @for (pkg of packages(); track pkg.id) {
            <div [class]="pkg.isPopular ? 'bg-slate-900/95 backdrop-blur-xl text-white transform lg:-translate-y-6 lg:z-10 border-slate-800' : (pkg.isTrial ? 'bg-white/90 backdrop-blur-xl text-slate-900 border-indigo-100 shadow-xl lg:-translate-y-3 z-0' : 'bg-white/70 backdrop-blur-xl text-slate-900 border-white hover:-translate-y-1')"
                 class="rounded-[2rem] p-8 border shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col relative group h-full">
              
              @if (pkg.isPopular) {
                <div class="absolute inset-0 bg-gradient-to-b from-indigo-500 to-cyan-500 rounded-[2rem] opacity-20 blur-lg pointer-events-none"></div>
                <div class="absolute top-0 right-0 bg-gradient-to-bl from-[#84d6ea] to-[#00cdff] text-white text-xs font-bold px-6 py-2 rounded-bl-2xl shadow-lg z-20">{{ texts().tagPopular }}</div>
              }

              @if (pkg.isTrial) {
                <div class="absolute inset-0 bg-gradient-to-b from-indigo-50 to-white rounded-[2rem] opacity-50 pointer-events-none"></div>
                <div class="absolute top-0 right-0 bg-gradient-to-bl from-indigo-400 to-purple-400 text-white text-xs font-bold px-6 py-2 rounded-bl-2xl shadow-lg z-20">{{ texts().tagTrial }}</div>
              }

              <div class="relative z-10 flex flex-col h-full">
                <h4 class="text-xl font-bold mb-4">{{ pkg.name }}</h4>
                <p [class]="pkg.isPopular ? 'text-slate-400 border-slate-800' : 'text-slate-500 border-slate-200/60'" 
                   class="text-sm mb-8 pb-8 border-b leading-relaxed font-medium min-h-[80px]">
                   {{ pkg.description }}
                </p>
                
                <!-- Main Categories Preview -->
                <ul class="space-y-4 mb-8 flex-grow">
                  @for (section of pkg.sections; track section.title) {
                    <li class="flex items-start gap-3 text-sm font-medium"
                        [class]="pkg.isPopular ? 'text-slate-200' : 'text-slate-700'">
                      <div [class]="pkg.isPopular ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' : 'text-indigo-500'"
                           class="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">
                         <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>
                      </div>
                      {{ section.title }}
                    </li>
                  }
                </ul>
                
                <button (click)="openDetails(pkg)"
                        [class]="pkg.isPopular ? 'bg-gradient-to-r from-[#84d6ea] to-[#00cdff] text-white border-white/10' : (pkg.isTrial ? 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-600 hover:text-white hover:border-indigo-600' : 'bg-white/50 border-slate-300 text-slate-900 hover:bg-slate-900 hover:text-white hover:border-slate-900')"
                        class="w-full py-4 rounded-xl border font-bold hover:shadow-lg transition-all relative">
                   {{ texts().btnSelect }}
                </button>
              </div>
            </div>
          }
        </div>
      </div>

      <!-- Details Modal -->
      @if (selectedPackage()) {
        <div class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" (click)="closeDetails()"></div>
          
          <div class="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-fade-in-up">
            
            <!-- Header -->
            <div class="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
              <div>
                <h3 class="text-2xl font-display font-bold text-slate-900">{{ selectedPackage()!.name }}</h3>
                <p class="text-slate-500 text-sm mt-1">{{ texts().modalTitle }}</p>
              </div>
              <button (click)="closeDetails()" class="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors">
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <!-- Content -->
            <div class="p-8 overflow-y-auto custom-scrollbar">
              <div class="space-y-8">
                @for (section of selectedPackage()!.sections; track section.title) {
                  <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h4 class="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                      {{ section.title }}
                    </h4>
                    
                    @if (section.items) {
                      <ul class="grid sm:grid-cols-2 gap-3 mb-4">
                        @for (item of section.items; track item) {
                          <li class="text-sm text-slate-600 flex items-start gap-2">
                            <svg class="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                            {{ item }}
                          </li>
                        }
                      </ul>
                    }

                    @if (section.subSections) {
                      <div class="space-y-4">
                        @for (sub of section.subSections; track sub.title) {
                          <div class="bg-white rounded-xl p-4 border border-slate-200/60">
                            <h5 class="font-bold text-slate-800 text-sm mb-3">{{ sub.title }}</h5>
                            <ul class="space-y-2">
                              @for (item of sub.items; track item.name) {
                                <li class="text-sm flex items-start gap-2" [class.text-slate-400]="!item.included" [class.text-slate-600]="item.included">
                                  @if (item.included) {
                                    <svg class="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                                  } @else {
                                    <svg class="w-4 h-4 text-slate-300 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                  }
                                  <span [class.line-through]="!item.included">{{ item.name }}</span>
                                </li>
                              }
                            </ul>
                          </div>
                        }
                      </div>
                    }
                  </div>
                }
              </div>
            </div>

            <!-- Footer -->
            <div class="p-6 border-t border-slate-100 bg-slate-50 flex justify-end">
               <a href="#contact" (click)="closeDetails()" class="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg">
                 {{ texts().btnContact }}
               </a>
            </div>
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
    .animate-fade-in-up {
      animation: fadeInUp 0.3s ease-out forwards;
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .custom-scrollbar::-webkit-scrollbar {
      width: 6px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(148, 163, 184, 0.5);
      border-radius: 3px;
    }
  `]
})
export class PricingComponent implements OnInit, OnDestroy {
  langService = inject(LanguageService);

  backgroundImages = [
    'assets/picture/br/1.png',
    'assets/picture/br/2.png',
    'assets/picture/br/3.png',
    'assets/picture/br/4.png',
  ];
  currentImageIndex = signal(0);
  private intervalId: any;

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.currentImageIndex.update(i => (i + 1) % this.backgroundImages.length);
    }, 9000);
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  selectedPackage = signal<PricingPackage | null>(null);

  openDetails(pkg: PricingPackage) {
    this.selectedPackage.set(pkg);
    document.body.style.overflow = 'hidden';
  }

  closeDetails() {
    this.selectedPackage.set(null);
    document.body.style.overflow = '';
  }

  texts = computed(() => {
    const isEn = this.langService.currentLang() === 'en';
    return {
      label: isEn ? 'Pricing' : '方案',
      headline: isEn ? 'Our Packages' : '服务套餐',
      subhead: isEn ? 'Choose the plan that best fits your business needs.' : '选择最适合您业务需求的方案。',
      btnSelect: isEn ? 'View Details' : '查看详情',
      btnContact: isEn ? 'Contact Us' : '联系我们',
      tagPopular: isEn ? 'Most Popular' : '最受欢迎',
      tagTrial: isEn ? 'Best for Trial' : '试用首选',
      modalTitle: isEn ? 'Package Details' : '套餐详情',
    };
  });

  packages = computed<PricingPackage[]>(() => {
    const isEn = this.langService.currentLang() === 'en';
    
    const googleSection: PackageSection = {
      title: isEn ? 'Google Management & Ads' : 'Google 管理与广告',
      items: isEn ? [
        'Google Full Site Display', 'Google Maps Display', 'Keyword/Term Setting', 
        'Search Ranking Optimization', 'Regular Review Replies', 'Exclusive Website Link', 
        'Daily Post Updates', 'Quantitative Paid Ads'
      ] : [
        'Google 全站展示', 'Google 地图展示', '关键词设置', 
        '搜索排名优化', '定期评论回复', '专属网站链接', 
        '每日帖子更新', '定量付费广告'
      ]
    };

    const designSection: PackageSection = {
      title: isEn ? 'Design Support' : '设计支持',
      subSections: [{
        title: isEn ? 'Poster Production' : '海报制作',
        items: [
          { name: isEn ? 'Holidays' : '节日', included: true },
          { name: isEn ? 'Coupons' : '优惠券', included: true },
          { name: isEn ? 'Gift Cards' : '礼品卡', included: true }
        ]
      }]
    };

    const reputationSection = (included: boolean): PackageSection => ({
      title: isEn ? 'Multi-platform Reputation Management' : '多平台口碑管理',
      subSections: [
        {
          title: isEn ? 'Yelp Function' : 'Yelp 运营',
          items: (isEn ? [
            'Yelp: Regular Review Replies', 'Yelp: Review Monitoring', 'Yelp: Regular Photo Updates'
          ] : [
            'Yelp: 定期评论回复', 'Yelp: 评论监控', 'Yelp: 定期照片更新'
          ]).map(name => ({ name, included }))
        },
        {
          title: isEn ? 'Twitter Function' : 'Twitter 运营',
          items: (isEn ? [
            'Twitter: Exclusive Website Link', 'Twitter: Review Monitoring & Replies', 'Twitter: Event Creation & Promotion'
          ] : [
            'Twitter: 专属网站链接', 'Twitter: 评论监控与回复', 'Twitter: 活动创建与推广'
          ]).map(name => ({ name, included }))
        }
      ]
    });

    return [
      {
        id: 'standard',
        name: isEn ? 'Standard Ad Package' : '标准广告套餐',
        description: isEn ? 'Essential Google management and basic booking system.' : '基础 Google 管理和基本预约系统。',
        sections: [
          googleSection,
          {
            title: isEn ? 'Website and Reservation System' : '网站与预约系统',
            subSections: [{
              title: isEn ? 'Online Booking Website' : '在线预约网站',
              items: [
                { name: isEn ? 'One-click Booking/Call/Navigation' : '一键预约/拨号/导航', included: true },
                { name: isEn ? 'Booking Email' : '预约邮件通知', included: true },
                { name: isEn ? 'Exclusive Page' : '专属页面', included: true },
                { name: isEn ? 'Gift Cards/Coupons' : '礼品卡/优惠券', included: true },
                { name: isEn ? 'Professional Mobile Website' : '专业移动端网站', included: false },
                { name: isEn ? 'Website QR Code' : '网站二维码', included: false },
                { name: isEn ? '5-Star Review Display QR Code' : '5星好评展示二维码', included: false },
                { name: isEn ? 'Promo Pop-ups' : '促销弹窗', included: false },
                { name: isEn ? 'Dynamic Video Embedding' : '动态视频嵌入', included: false }
              ]
            }]
          },
          designSection,
          reputationSection(false)
        ]
      },
      {
        id: 'upgrade',
        name: isEn ? 'Upgrade Ad Package' : '升级广告套餐',
        description: isEn ? 'Advanced features with independent domain and mobile optimization.' : '包含独立域名和移动端优化的高级功能。',
        isTrial: true,
        sections: [
          googleSection,
          {
            title: isEn ? 'Website and Reservation System' : '网站与预约系统',
            subSections: [{
              title: isEn ? 'Independent Domain Booking Website' : '独立域名预约网站',
              items: [
                { name: isEn ? 'Professional Mobile Website' : '专业移动端网站', included: true },
                { name: isEn ? 'Professional Booking Website' : '专业预约网站', included: true },
                { name: isEn ? 'One-click Call/Navigation' : '一键拨号/导航', included: true },
                { name: isEn ? 'Booking Email' : '预约邮件通知', included: true },
                { name: isEn ? 'Website QR Code' : '网站二维码', included: true },
                { name: isEn ? '5-Star Review Display QR Code' : '5星好评展示二维码', included: true },
                { name: isEn ? 'Promo Pop-ups' : '促销弹窗', included: true },
                { name: isEn ? 'Dynamic Video Embedding' : '动态视频嵌入', included: true }
              ]
            }]
          },
          designSection,
          reputationSection(false)
        ]
      },
      {
        id: 'pro',
        name: isEn ? 'Professional Ad Package' : '专业广告套餐',
        description: isEn ? 'Full suite including Yelp and Twitter management.' : '包含 Yelp 和 Twitter 管理的全套方案。',
        isPopular: true,
        sections: [
          googleSection,
          {
            title: isEn ? 'Website and Reservation System' : '网站与预约系统',
            subSections: [{
              title: isEn ? 'Independent Domain Booking Website' : '独立域名预约网站',
              items: [
                { name: isEn ? 'Professional Mobile Website' : '专业移动端网站', included: true },
                { name: isEn ? 'Professional Booking Website' : '专业预约网站', included: true },
                { name: isEn ? 'One-click Call/Navigation' : '一键拨号/导航', included: true },
                { name: isEn ? 'Booking Email' : '预约邮件通知', included: true },
                { name: isEn ? 'Website QR Code' : '网站二维码', included: true },
                { name: isEn ? '5-Star Review Display QR Code' : '5星好评展示二维码', included: true },
                { name: isEn ? 'Promo Pop-ups' : '促销弹窗', included: true },
                { name: isEn ? 'Dynamic Video Embedding' : '动态视频嵌入', included: true }
              ]
            }]
          },
          designSection,
          reputationSection(true)
        ]
      }
    ];
  });
}
