import React, { useRef, useState, useEffect } from 'react';
import { UserCheck, Briefcase, Award, GraduationCap, BookOpen, Building2, School, FlaskConical } from 'lucide-react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const Reveal: React.FC<RevealProps> = ({ children, className = "", delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export const InstructorSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const instructorImgUrl = "https://postfiles.pstatic.net/MjAyNjExMDRfMjY5/MDAxNzkzNzc5Mjc2OTQ3.MuwfYeZHqUVquWbTvZbKnDiYzBZ-mBkpj6Dqpqg7bzog.hZ-Jv7Zq0kX_3f2zNsrOP4BTzWOwr2_7rikik4uuStsg.PNG/kbt_teacher1.png?type=w966";

  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden border-t border-zinc-900">
      <div className="container mx-auto px-4 relative z-10">
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-red-600 mb-4">
              <GraduationCap size={14} />
              <span className="text-xs font-bold tracking-wide uppercase">Instructor</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              탄탄한 기술과<br />
              <span className="text-red-600">경험을 지닌 전문 강사</span>
            </h2>
          </div>
        </Reveal>

        <div className="max-w-5xl mx-auto bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-8">
            {!imgError ? (
              <img 
                src={instructorImgUrl} 
                alt="김범택 강사" 
                className="w-36 h-36 rounded-full mx-auto mb-4 object-cover border-2 border-red-600/50 shadow-xl" 
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-36 h-36 rounded-full mx-auto mb-4 bg-zinc-800 border-2 border-red-600/50 shadow-xl flex items-center justify-center">
                <GraduationCap size={54} className="text-red-500" />
              </div>
            )}
            <h3 className="text-2xl font-black text-white">김범택 <span className="text-red-500 text-lg font-bold">| 강사</span></h3>
            <p className="text-zinc-300 font-medium text-sm mt-1">클라우드 구축 및 컨설팅 전문가</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {['클라우드 엔지니어링', '보안', '가상화', '인공지능'].map(skill => (
              <span key={skill} className="bg-zinc-800/80 border border-zinc-700/50 text-zinc-200 px-4 py-1.5 rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>

          {/* 수강 인원 및 만족도 안내 카드 */}
          <div className="bg-zinc-950/80 p-6 rounded-2xl border border-zinc-800 mb-8 max-w-2xl mx-auto text-center space-y-2">
            <p className="text-zinc-200 text-sm md:text-base font-semibold">
              총 수강 인원은 <span className="text-red-500 font-bold">26명</span>이며, 평균만족도는 <span className="text-red-500 font-bold">4.9점</span>입니다.
            </p>
            <p className="text-zinc-300 text-sm md:text-base font-semibold">
              총 평가인원은 <span className="text-red-500 font-bold">23명</span>이며 평가참여율은 <span className="text-red-500 font-bold">88.5%</span>입니다.
            </p>
          </div>

          {/* 만족도 평가 테이블 */}
          <div className="overflow-x-auto mb-12 relative rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4">
            <div className="md:hidden text-center text-zinc-500 text-xs mb-2 animate-pulse">← 좌우로 스크롤하여 확인하세요 →</div>
            <table className="w-full text-center text-zinc-200 text-sm border-collapse min-w-[620px]">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 font-bold text-xs md:text-sm">
                  <th className="py-3 px-2">전반적 만족도</th>
                  <th className="py-3 px-2">훈련내용</th>
                  <th className="py-3 px-2">훈련교사</th>
                  <th className="py-3 px-2">훈련방법</th>
                  <th className="py-3 px-2">시설장비</th>
                  <th className="py-3 px-2">행정서비스</th>
                  <th className="py-3 px-2">취업지원</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-base font-black text-red-500">
                  <td className="py-3 px-2">4.9</td>
                  <td className="py-3 px-2">4.9</td>
                  <td className="py-3 px-2">5.0</td>
                  <td className="py-3 px-2">4.8</td>
                  <td className="py-3 px-2">4.6</td>
                  <td className="py-3 px-2">4.9</td>
                  <td className="py-3 px-2">4.7</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-2 gap-8 border-t border-zinc-800 pt-10">
            {/* 주요경력 */}
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800/80">
              <div className="flex items-center gap-2 mb-4 text-white">
                <Briefcase size={20} className="text-red-500" />
                <h4 className="text-lg font-bold">주요경력</h4>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-red-500 font-bold text-xs uppercase tracking-wider mb-1.5">현재</p>
                  <ul className="text-zinc-300 text-sm space-y-1">
                    <li>· (現) kt Cloud 클라우드 인프라 전임강의</li>
                    <li>· (現) 클라우드분야 컨설팅 및 구축강의 프리랜서</li>
                  </ul>
                </div>
                <div>
                  <p className="text-zinc-400 font-bold text-xs uppercase tracking-wider mb-1.5">이전</p>
                  <ul className="text-zinc-400 text-sm space-y-1.5">
                    <li>· (前) kt Cloud 클라우드 인프라 전임강의 (1회차,4회차)</li>
                    <li>· (前) 하니웰 코리아 네트워크 보안 구축 및 운영</li>
                    <li>· (前) 시스코코리아 무선라우터 개발 및 최적화</li>
                    <li>· (前) 글로벌널리지 네트워크㈜ 네트워크, 서버, 가상화</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 기업 강의 */}
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800/80">
              <div className="flex items-center gap-2 mb-4 text-white">
                <Building2 size={20} className="text-red-500" />
                <h4 className="text-lg font-bold">기업 강의</h4>
              </div>
              <div className="space-y-2 text-zinc-300 text-sm">
                <p className="leading-relaxed">
                  · [KaKao] Kakao 클라우드 엔지니어링 과정
                </p>
                <p className="leading-relaxed">
                  · [신세계아이엔씨] 클라우드 강의
                </p>
                <p className="leading-relaxed">
                  · [CJ올리브네트웍스] 클라우드 강의
                </p>
                <p className="text-zinc-400 text-xs">
                  · aws, 컨테이너, 쿠버네티스 강의
                </p>
              </div>
            </div>

            {/* 대학 강의 */}
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800/80">
              <div className="flex items-center gap-2 mb-4 text-white">
                <School size={20} className="text-red-500" />
                <h4 className="text-lg font-bold">대학 강의</h4>
              </div>
              <div className="space-y-2 text-zinc-300 text-sm">
                <p className="leading-relaxed">
                  · 강원대, 계명대, 전남대, 경기대, 아주대, 성균관대 등
                </p>
                <p className="text-zinc-400 text-xs">
                  · 클라우드 강의
                </p>
              </div>
            </div>

            {/* 강의 경력 */}
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800/80">
              <div className="flex items-center gap-2 mb-4 text-white">
                <Award size={20} className="text-red-500" />
                <h4 className="text-lg font-bold">강의 경력</h4>
              </div>
              <ul className="text-zinc-300 text-sm space-y-1.5">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">·</span>
                  <span>[IITP 혁신성장 인재 양성사업] 클라우드 강의</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">·</span>
                  <span>[한국폴리텍대학] 하이테크 프로젝트 진행</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">·</span>
                  <span>K-Software Empowerment BootCamp(KSEB)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">·</span>
                  <span>AWS 클라우드엔지니어링</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">·</span>
                  <span>SK텔레콤, 신한 등 기업 재직자 강의</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">·</span>
                  <span className="text-zinc-400 text-xs">이외 다수 클라우드, 보안 관련 강의</span>
                </li>
              </ul>
            </div>
          </div>
          <p className="text-zinc-500 text-xs mt-8 text-center">※ 운영상의 이유로 강사가 변경될 수 있습니다.</p>
        </div>
      </div>
    </section>
  );
};


