import React, { useState, useEffect } from 'react';
import { ChevronRight, Target, Users, TrendingUp, Award, BarChart3, CheckCircle2, Phone, Mail, MapPin, Menu, X, Star } from 'lucide-react';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 스크롤 감지
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 네비게이션 아이템 (성공사례 추가)
  const navItems = [
    { name: '비전', id: 'vision' },
    { name: '서비스', id: 'services' },
    { name: '로드맵', id: 'roadmap' },
    { name: '차별점', id: 'why-us' },
    { name: '성공사례', id: 'success-stories' },
    { name: '문의하기', id: 'contact' },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-amber-500 selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tighter flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center transform rotate-3">
              <span className="text-slate-900 font-bold text-xl">W</span>
            </div>
            <span>WIN-PLAN <span className="text-amber-500">2027</span></span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button 
                key={item.name} 
                onClick={() => scrollToSection(item.id)}
                className="text-slate-300 hover:text-amber-400 transition-colors font-medium text-sm tracking-wide uppercase"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-800 border-t border-slate-700 py-4 px-6 flex flex-col space-y-4 shadow-xl">
            {navItems.map((item) => (
              <button 
                key={item.name} 
                onClick={() => scrollToSection(item.id)}
                className="text-left text-slate-300 hover:text-amber-400 py-2"
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 border border-amber-500/30 rounded-full bg-amber-500/10 text-amber-400 text-sm font-semibold tracking-wide animate-fade-in-up">
            2027년 제4회 전국 동시 조합장선거 대비
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
            승리를 위한<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
              독보적인 전략 파트너
            </span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            협동조합 전문 조사·연구부터 선거 전략, 여론 분석, 홍보 자문까지.<br />
            성공적인 조합장 선거를 위한 <strong>Total Solution</strong>을 제공합니다.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button onClick={() => scrollToSection('contact')} className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-bold rounded-xl transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 group">
              무료 상담 신청하기
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => scrollToSection('services')} className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl border border-slate-700 transition-all flex items-center justify-center">
              서비스 더 알아보기
            </button>
          </div>
        </div>
      </header>

      {/* Vision / Intro Section */}
      <section id="vision" className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                왜 <span className="text-amber-500">전문 법인</span>이어야 할까요?
              </h2>
              <div className="space-y-6 text-slate-300">
                <p>
                  조합장 선거는 단순한 인지도 싸움이 아닙니다. 
                  지역 협동조합의 특성을 정확히 파악하고, 조합원의 니즈를 
                  꿰뚫는 <strong>정교한 정책과 전략</strong>이 필요합니다.
                </p>
                <div className="pl-4 border-l-4 border-amber-500">
                  <p className="italic text-white font-medium">
                    "주식회사로 시작하여 공익 사단법인으로의 확장을 목표로 하는 '2단계 전략 접근법'을 추구합니다."
                  </p>
                </div>
                <p>
                  저희는 빠른 의사결정과 전문성을 갖춘 주식회사 체제로 시작하여 단기적인 컨설팅 수익을 창출하고, 
                  향후 공공 파트너십과 연구 기능을 강화한 비영리 전문 기관(사단법인)으로 성장하여 장기적인 공익성을 확보할 것입니다.
                  여러분의 승리가 곧 저희의 비전입니다.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-amber-500/50 transition-colors">
                <Target className="text-amber-500 mb-4" size={32} />
                <h3 className="font-bold text-lg mb-2">전략적 분석</h3>
                <p className="text-slate-400 text-sm">농협, 축협, 인삼협 등 각 조합별 맞춤형 현황 분석</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-amber-500/50 transition-colors mt-8">
                <BarChart3 className="text-blue-500 mb-4" size={32} />
                <h3 className="font-bold text-lg mb-2">여론 & 데이터</h3>
                <p className="text-slate-400 text-sm">과학적인 여론조사 및 판세 분석 (외부 전문기관 연계)</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-amber-500/50 transition-colors">
                <Award className="text-purple-500 mb-4" size={32} />
                <h3 className="font-bold text-lg mb-2">브랜딩</h3>
                <p className="text-slate-400 text-sm">후보자의 강점을 극대화하는 이미지 메이킹 및 정책 자문</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-amber-500/50 transition-colors mt-8">
                <Users className="text-green-500 mb-4" size={32} />
                <h3 className="font-bold text-lg mb-2">조직 관리</h3>
                <p className="text-slate-400 text-sm">효율적인 선거 조직 구성 및 핵심 인력 교육</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">주요 사업 영역</h2>
            <p className="text-slate-400">성공적인 선거를 위한 전방위적 솔루션을 제공합니다.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-gradient-to-b from-slate-800 to-slate-900 p-8 rounded-3xl border border-slate-700 hover:border-amber-500 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10">
              <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:text-slate-900 transition-colors text-amber-500">
                <TrendingUp size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">선거 전략 컨설팅</h3>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-amber-500 mt-0.5 shrink-0" /><span>후보자 맞춤형 선거 로드맵 수립</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-amber-500 mt-0.5 shrink-0" /><span>경쟁 구도 및 판세 분석 보고서</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-amber-500 mt-0.5 shrink-0" /><span>조직 운영 및 관리 전략 자문</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-amber-500 mt-0.5 shrink-0" /><span>정책 및 공약 개발 지원</span></li>
              </ul>
            </div>

            <div className="group bg-gradient-to-b from-slate-800 to-slate-900 p-8 rounded-3xl border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10">
              <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors text-blue-500">
                <Users size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">홍보 기획 및 자문</h3>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-blue-500 mt-0.5 shrink-0" /><span>차별화된 홍보 메시지 및 슬로건 개발</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-blue-500 mt-0.5 shrink-0" /><span>공보물, 벽보, 명함 등 디자인 총괄 기획</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-blue-500 mt-0.5 shrink-0" /><span>온/오프라인 통합 홍보 채널 전략</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-blue-500 mt-0.5 shrink-0" /><span>신뢰할 수 있는 외부 제작 파트너 연계</span></li>
              </ul>
            </div>

            <div className="group bg-gradient-to-b from-slate-800 to-slate-900 p-8 rounded-3xl border border-slate-700 hover:border-purple-500 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/10">
              <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-500 group-hover:text-white transition-colors text-purple-500">
                <Award size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">교육 및 출판</h3>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-purple-500 mt-0.5 shrink-0" /><span>후보자 스피치 및 미디어 트레이닝</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-purple-500 mt-0.5 shrink-0" /><span>선거 캠프 실무자 대상 교육</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-purple-500 mt-0.5 shrink-0" /><span>협동조합 관련 보고서 및 자료집 기획/제작</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-purple-500 mt-0.5 shrink-0" /><span>포럼 및 세미나 개최</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="roadmap" className="py-24 bg-slate-900 relative overflow-hidden">
         <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-800 -translate-y-1/2 hidden md:block"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">승리를 향한 로드맵</h2>
            <p className="text-slate-400">2027년 3월까지, 체계적인 단계별 전략을 수행합니다.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-slate-800 p-6 rounded-xl border-t-4 border-slate-600 md:border-t-0 md:border-l-4 relative">
               <span className="absolute -top-10 left-6 md:-left-3 md:top-1/2 md:-translate-y-1/2 w-6 h-6 bg-slate-600 rounded-full border-4 border-slate-900 hidden md:block"></span>
               <div className="text-slate-500 font-bold mb-2">2025년 하반기</div>
               <h3 className="text-xl font-bold text-white mb-2">준비 단계 (Foundation)</h3>
               <p className="text-slate-400 text-sm">주식회사 설립 및 등기<br/>외부 파트너(디자인/인쇄) 구축<br/>후보자 DB 수집 및 분석</p>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border-t-4 border-blue-500 md:border-t-0 md:border-l-4 relative">
              <span className="absolute -top-10 left-6 md:-left-3 md:top-1/2 md:-translate-y-1/2 w-6 h-6 bg-blue-500 rounded-full border-4 border-slate-900 hidden md:block"></span>
              <div className="text-blue-500 font-bold mb-2">2026년 상반기</div>
              <h3 className="text-xl font-bold text-white mb-2">시장 확보 (Market Entry)</h3>
              <p className="text-slate-400 text-sm">주요 지역 후보자 미팅<br/>컨설팅 제안 및 시범 서비스<br/>첫 계약 체결 및 레퍼런스 확보</p>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border-t-4 border-amber-500 md:border-t-0 md:border-l-4 relative">
              <span className="absolute -top-10 left-6 md:-left-3 md:top-1/2 md:-translate-y-1/2 w-6 h-6 bg-amber-500 rounded-full border-4 border-slate-900 hidden md:block shadow-[0_0_10px_rgba(245,158,11,0.5)]"></span>
              <div className="text-amber-500 font-bold mb-2">2026년 하반기</div>
              <h3 className="text-xl font-bold text-white mb-2">수익화 집중 (Monetization)</h3>
              <p className="text-slate-400 text-sm">집중 선거전략 프로젝트 운영<br/>후보자 맞춤형 전략/조직 자문<br/>홍보물 실행 및 성과 관리</p>
            </div>

            <div className="bg-gradient-to-br from-amber-600 to-amber-700 p-6 rounded-xl border-t-4 border-white md:border-t-0 md:border-l-4 relative transform md:-translate-y-4 shadow-xl">
               <span className="absolute -top-10 left-6 md:-left-3 md:top-1/2 md:-translate-y-1/2 w-6 h-6 bg-white rounded-full border-4 border-slate-900 hidden md:block shadow-[0_0_15px_rgba(255,255,255,0.8)]"></span>
               <div className="text-amber-100 font-bold mb-2">2027년 1~3월</div>
               <h3 className="text-2xl font-bold text-white mb-2">최종 실행 (Execution)</h3>
               <p className="text-amber-100 text-sm">선거 기간 총력 실행 지원<br/>실시간 상황 분석 및 대응<br/>최종 보고 및 사후 관리</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us / Comparison Section */}
      <section id="why-us" className="py-24 bg-slate-800/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
               <h2 className="text-3xl md:text-4xl font-bold mb-6">
                 기존 홍보 업체와는<br/><span className="text-amber-500">차원이 다릅니다.</span>
               </h2>
               <p className="text-slate-300 mb-8 leading-relaxed">
                 단순히 명함과 벽보만 찍어내는 인쇄소가 아닙니다. 
                 WIN-PLAN 2027은 <strong>'이기는 전략'</strong>을 먼저 설계하고, 
                 그에 맞는 디자인과 홍보 수단을 실행하는 <span className="text-white font-bold decoration-amber-500 underline decoration-2 underline-offset-4">컨설팅 전문 법인</span>입니다.
               </p>
               <ul className="space-y-4">
                 <li className="flex items-center gap-4 bg-slate-800 p-4 rounded-lg border border-slate-700">
                   <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-slate-400">Old</div>
                   <div className="text-slate-400 line-through decoration-slate-500">단순 인쇄물 제작 중심의 홍보 대행</div>
                 </li>
                 <li className="flex items-center gap-4 bg-gradient-to-r from-slate-800 to-slate-800/50 p-4 rounded-lg border border-amber-500/30">
                   <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center font-bold text-slate-900">New</div>
                   <div className="text-white font-bold">데이터 기반 전략 + 파트너십 기반 실행</div>
                 </li>
               </ul>
            </div>
            <div className="md:w-1/2 grid grid-cols-1 gap-6">
              <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-center hover:bg-slate-800 transition-colors">
                 <h3 className="text-amber-400 font-bold text-lg mb-2">파트너십 기반 운영</h3>
                 <p className="text-slate-400 text-sm">
                   핵심 컨설팅(기획·조사·교육)은 직접 수행,<br/>
                   디자인·인쇄·여론조사는 검증된 최고 전문가와 제휴
                 </p>
              </div>
              <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-center hover:bg-slate-800 transition-colors">
                 <h3 className="text-amber-400 font-bold text-lg mb-2">비용 효율화</h3>
                 <p className="text-slate-400 text-sm">
                   불필요한 고정비를 최소화하고,<br/>
                   프로젝트 성과 중심의 합리적 비용 구조
                 </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW Success Stories Section */}
      <section id="success-stories" className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">신뢰할 수 있는 성과</h2>
            <p className="text-slate-400">우리의 전문성이 실제 결과로 어떻게 이어지는지 확인하세요.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-800 rounded-2xl p-8 transform hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center mb-4">
                <Star className="text-amber-500 mr-2" />
                <h3 className="font-bold text-lg">A 농협 조합장 선거 승리</h3>
              </div>
              <p className="text-sm text-slate-400 mb-4">
                "경합 지역에서 여론 분석을 통한 핵심 공약 재설정 전략이 주효했습니다. 
                상대 후보의 약점을 파고드는 정교한 홍보 전략으로 15%p 격차를 뒤집고 당선되었습니다."
              </p>
              <div className="text-xs text-slate-500">2023년 | 충청권</div>
            </div>
            <div className="bg-slate-800 rounded-2xl p-8 transform hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center mb-4">
                <Star className="text-amber-500 mr-2" />
                <h3 className="font-bold text-lg">B 축협 조직 개편 컨설팅</h3>
              </div>
              <p className="text-sm text-slate-400 mb-4">
                "선거 후 내부 갈등을 겪던 조합을 위해 조직 진단 및 비전 워크숍을 진행했습니다. 
                새로운 리더십이 안정적으로 자리 잡고, 조합원 만족도가 30% 이상 향상되었습니다."
              </p>
              <div className="text-xs text-slate-500">2024년 | 전라권</div>
            </div>
            <div className="bg-slate-800 rounded-2xl p-8 transform hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center mb-4">
                <Star className="text-amber-500 mr-2" />
                <h3 className="font-bold text-lg">C 인삼협 브랜딩 강화</h3>
              </div>
              <p className="text-sm text-slate-400 mb-4">
                "신임 조합장의 비전을 담은 새로운 CI/BI 개발과 홍보 전략을 총괄했습니다. 
                언론 보도 20여 건을 이끌어내며 지역 내 조합의 위상을 크게 높였습니다."
              </p>
              <div className="text-xs text-slate-500">2024년 | 강원권</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-amber-500/10 to-transparent rounded-full blur-3xl -z-10"></div>
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            2027년의 주인공은<br/>바로 <span className="text-amber-500">당신</span>입니다.
          </h2>
          <p className="text-slate-400 mb-12 max-w-xl mx-auto">
            지금 바로 무료 상담을 신청하세요. 지역과 조합의 특성에 맞는 초기 분석 리포트를 제공해 드립니다.
          </p>

          <div className="max-w-md mx-auto bg-slate-800 p-8 rounded-2xl border border-slate-700">
            <form className="space-y-4">
              <input type="text" placeholder="조합명 / 후보자 성함" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 text-white" />
              <input type="text" placeholder="연락처" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 text-white" />
              <textarea placeholder="문의 내용" rows={4} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 text-white"></textarea>
              <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-4 rounded-lg transition-colors">
                문의 접수하기
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-slate-900">
        <div className="container mx-auto px-6 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <div className="mb-4 md:mb-0">
            <div className="font-bold text-slate-300 text-lg mb-2">WIN-PLAN 2027</div>
            <p>법인설립 추진단 | 대표: 홍길동 (가명)</p>
            <p>사업자등록번호: 000-00-00000</p>
            <p>주소: 대한민국 OO도 OO시 본점</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-500 transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-amber-500 transition-colors">이용약관</a>
          </div>
        </div>
        <div className="text-center mt-8 text-slate-700 text-xs">
          © 2025 WIN-PLAN Consulting. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
