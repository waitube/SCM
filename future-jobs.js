/* future-jobs.js — 10~15년 후 미래 직업 50개 순위 (수시매칭 '사주·직업' 탭)
   계산식과 자료는 wai/index.html 과 같습니다(2026.12.23). 여기서는 생년월일시만으로 계산하므로
   명리(4신 업종·십신 역할)와 구성학만 반영하고, 검사·지문 점수는 WAI 리포트에서만 더합니다. */
(function(){
const S=window.SajuCore, W={};
W.SIMMYEONG={"yang":{"장생":3,"목욕":3,"관대":4,"건록":5,"제왕":5,"쇠":4,"병":4,"사":3,"묘":2,"절":1,"태":1,"양":2},"yin":{"장생":3,"목욕":3,"관대":4,"건록":5,"제왕":5,"쇠":3,"병":2,"사":2,"묘":1,"절":1,"태":1,"양":2}};
W.FUTURE_WORK={"독립·개척형":{"gods":["비견","겁재","편재","편관"],"ennea":[3,7,8],"fit":"1인 기업, 창업, 큰 계약을 따내는 일, 위기 돌파 리더","risk":"확장이 지나쳐 마무리가 약해질 수 있어요","fix":"꼼꼼한 동료와 AI 자동화 도구로 마무리를 보완하세요"},"창의·표현형":{"gods":["식신","상관"],"ennea":[4,7],"fit":"AI 활용 설계, XR 콘텐츠, 브랜드 이야기, 웰니스 기획","risk":"감정 기복과 수입에 대한 불안이 생길 수 있어요","fix":"플랫폼이나 커뮤니티 같은 꾸준한 기반을 먼저 만드세요"},"관리·신뢰형":{"gods":["정재","정관"],"ennea":[1,6],"fit":"AI 윤리 감사, 사이버 보안, 데이터센터, 자산 신탁, 공급망 관리","risk":"변화 앞에서 지나치게 굳어질 수 있어요","fix":"새 기술을 배우는 시간을 일정에 고정해 두세요"},"통찰·돌봄형":{"gods":["편인","정인"],"ennea":[2,5,9],"fit":"교육 설계, 심리·진로 상담, 여러 분야를 잇는 연구, 통합 돌봄","risk":"남을 돌보거나 몰입하다 에너지가 바닥날 수 있어요","fix":"일과 쉼의 경계를 분명히 정하세요"}};
W.FUTURE_FIELD={"목":"성장·생명·교육·친환경","화":"에너지·AI·미디어·심리","토":"플랫폼·공간·돌봄 인프라","금":"로봇·정밀의료·보안·검증","수":"빅데이터·전략·글로벌·우주해양"};
W.FUTURE_JOBS=[{"n":1,"job":"AI 기반 맞춤형 교육 설계자","role":"개인 뇌 인지·성향별 AI 학습 경로 설계","elem":"목","risk":"낮음","star":5,"gods":["정인"],"draft":false,"group":"문과","majors":"교육공학과, 교육학과, 심리학과","mbtiF":["ENFJ"],"enneaF":[],"hollandF":["S"],"kuseiF":[9],"mx":["목NF"],"fpF":["정기"],"miF":["대인관계 지능","언어 지능"]},
{"n":2,"job":"스마트팜·수직농업 운영 전문가","role":"데이터·자동화 기반 미래형 식량 생산","elem":"목","risk":"보통","star":4,"gods":["식신"],"draft":false,"group":"이과","majors":"스마트팜학과, 농학과, 원예학과","mbtiF":["ISFP"],"enneaF":[9],"hollandF":["R"],"kuseiF":[2],"mx":["목SP"],"fpF":["호형"],"miF":["자연변식 지능"]},
{"n":3,"job":"유전자·세포 치료 연구원","role":"난치병 치료 및 항노화 바이오 의약품 개발","elem":"목","risk":"낮음","star":5,"gods":["식신","정인"],"draft":false,"group":"이과","majors":"생명과학과, 의예과, 유전공학과","mbtiF":[],"enneaF":[5],"hollandF":["I"],"kuseiF":[],"mx":["목NT"],"fpF":["두형"],"miF":["자연변식 지능"]},
{"n":4,"job":"기후·탄소중립(ESG) 컨설턴트","role":"기업 친환경 전환 및 탄소 배출권 전략 수립","elem":"목","risk":"낮음","star":4,"gods":["정관","비견"],"draft":true,"group":"문과","majors":"환경공학과, 경영학과, 환경정책 관련 학과","mbtiF":["ENFJ"],"enneaF":[1],"hollandF":[],"kuseiF":[4],"mx":["목SJ"],"fpF":["두형","쌍기"],"miF":["자연변식 지능"]},
{"n":5,"job":"시니어 라이프·커리어 코치","role":"100세 시대 은퇴 후 제2의 인생·일자리 설계","elem":"목","risk":"낮음","star":5,"gods":["정인"],"draft":false,"group":"문과","majors":"사회복지학과, 상담심리학과, 노인복지 관련 학과","mbtiF":["INFJ"],"enneaF":[2],"hollandF":["S"],"kuseiF":[],"mx":["목NF"],"fpF":["정기"],"miF":["자기이해 지능"]},
{"n":6,"job":"바이오 소재·대체식품 개발자","role":"배양육, 친환경 생분해 소재 등 미래 자원 연구","elem":"목","risk":"낮음","star":4,"gods":["식신"],"draft":false,"group":"이과","majors":"식품공학과, 생명공학과, 고분자공학과","mbtiF":["ISFP"],"enneaF":[],"hollandF":["I"],"kuseiF":[7],"mx":[],"fpF":["반기"],"miF":["지체조작 지능","자연변식 지능"]},
{"n":7,"job":"도시 숲·생태 복원 건축가","role":"기후 위기 대응 도심 녹지·친환경 공간 설계","elem":"목","risk":"낮음","star":4,"gods":["식신"],"draft":true,"group":"이과","majors":"조경학과, 산림학과, 건축학과","mbtiF":["ISFP"],"enneaF":[9],"hollandF":["A"],"kuseiF":[5],"mx":["목SP"],"fpF":["반기"],"miF":["공간 지능","자연변식 지능"]},
{"n":8,"job":"아동·청소년 발달 및 진로 설계사","role":"AI 시대 인간 고유 강점 발굴 및 융합 진로 지도","elem":"목","risk":"낮음","star":4,"gods":["정인"],"draft":true,"group":"문과","majors":"교육학과, 아동·청소년학과, 상담심리학과","mbtiF":["INFJ"],"enneaF":[],"hollandF":[],"kuseiF":[],"mx":["목SJ"],"fpF":["정기"],"miF":["자기이해 지능"]},
{"n":9,"job":"산림 치유·자연 기반 웰니스 디렉터","role":"자연환경 활용 번아웃 회복 프로그램 기획","elem":"목","risk":"낮음","star":4,"gods":["식신"],"draft":true,"group":"문과","majors":"산림학과, 심리학과, 스포츠·건강 관련 학과","mbtiF":["INFP","ESFP"],"enneaF":[4,7],"hollandF":[],"kuseiF":[7],"mx":[],"fpF":["정기"],"miF":["지체율동 지능"]},
{"n":10,"job":"신규 비즈니스·스타트업 기획자(PM)","role":"기술과 시장의 빈틈을 찾아 새 서비스 싹틔우기","elem":"목","risk":"보통","star":5,"gods":["상관","겁재"],"draft":false,"group":"문과","majors":"경영학과, 창업학과, 산업공학과","mbtiF":["ENTP"],"enneaF":[3],"hollandF":["E"],"kuseiF":[3],"mx":["목NT"],"fpF":["반기","두형"],"miF":["자기이해 지능"]},
{"n":11,"job":"AI 프롬프트·워크플로우 아키텍트","role":"기업·개인 맞춤형 AI 지시 체계 및 업무 흐름 설계","elem":"화","risk":"보통","star":5,"gods":["상관"],"draft":false,"group":"이과","majors":"인공지능학과, 컴퓨터공학과, 산업공학과","mbtiF":["INTJ","ENTP"],"enneaF":[7],"hollandF":[],"kuseiF":[3],"mx":["화NT"],"fpF":["반기"],"miF":["논리수리 지능"]},
{"n":12,"job":"차세대 에너지 엔지니어","role":"수소·핵융합·태양광 등 AI 시대 막대한 전력 책임","elem":"화","risk":"낮음","star":5,"gods":["식신"],"draft":true,"group":"이과","majors":"에너지공학과, 전기공학과, 원자력공학과","mbtiF":["ISTP"],"enneaF":[],"hollandF":["R"],"kuseiF":[3],"mx":["화SP"],"fpF":["두형"],"miF":["지체조작 지능"]},
{"n":13,"job":"정신건강·번아웃 전문 심리상담사","role":"디지털 피로와 고립감 속 인간의 마음 치유","elem":"화","risk":"낮음","star":5,"gods":["편인"],"draft":false,"group":"문과","majors":"심리학과, 상담심리학과, 뇌인지과학과","mbtiF":["INFJ"],"enneaF":[9],"hollandF":["S"],"kuseiF":[1],"mx":["화NF"],"fpF":["정기"],"miF":["자기이해 지능","음악 지능"]},
{"n":14,"job":"XR(확장현실)·가상공간 크리에이터","role":"가상·증강현실 속 교육·엔터·쇼핑 공간 제작","elem":"화","risk":"보통","star":4,"gods":["상관"],"draft":false,"group":"예체능","majors":"게임학과, 미디어아트학과, 영상학과","mbtiF":["ENFP"],"enneaF":[7],"hollandF":["A"],"kuseiF":[3],"mx":[],"fpF":["반기"],"miF":["공간 지능","자연관찰 지능"]},
{"n":15,"job":"1인 미디어·버추얼 IP 프로듀서","role":"AI 기술과 인간 스토리텔링 결합, 팬덤 구축","elem":"화","risk":"보통","star":4,"gods":["상관"],"draft":false,"group":"예체능","majors":"미디어커뮤니케이션학과, 영상콘텐츠학과","mbtiF":["ENFP"],"enneaF":[3],"hollandF":[],"kuseiF":[7],"mx":[],"fpF":["반기","쌍기"],"miF":["언어 지능","음악 지능"]},
{"n":16,"job":"디지털 헬스케어·수면 테크 전문가","role":"빛·소리·생체 신호 분석을 통한 수면·활력 개선","elem":"화","risk":"보통","star":4,"gods":["식신","편인"],"draft":true,"group":"이과","majors":"의공학과, 보건 계열, 뇌인지과학과","mbtiF":["ISFJ","ESFP"],"enneaF":[],"hollandF":[],"kuseiF":[],"mx":["화SJ"],"fpF":["정기","쌍기"],"miF":["지체율동 지능","음악 지능"]},
{"n":17,"job":"브랜드 스토리텔러·감성 마케터","role":"정보 홍수 속 사람의 마음을 움직이는 서사 창조","elem":"화","risk":"보통","star":4,"gods":["상관"],"draft":false,"group":"문과","majors":"광고홍보학과, 국어국문학과, 경영학과","mbtiF":["INFP"],"enneaF":[4],"hollandF":["A"],"kuseiF":[7],"mx":["화NF"],"fpF":["반기"],"miF":["언어 지능"]},
{"n":18,"job":"광학·반도체·양자컴퓨팅 소자 연구원","role":"빛과 전기 원리의 초고속 연산 칩 핵심 개발","elem":"화","risk":"낮음","star":5,"gods":["편인"],"draft":true,"group":"이과","majors":"물리학과, 전자공학과, 반도체공학과","mbtiF":["INTP"],"enneaF":[5],"hollandF":["I"],"kuseiF":[9],"mx":["화NT"],"fpF":["두형"],"miF":["논리수리 지능"]},
{"n":19,"job":"실감형 공연·전시 아트 디렉터","role":"기술과 예술을 결합한 오프라인 현장 경험 연출","elem":"화","risk":"낮음","star":4,"gods":["상관"],"draft":true,"group":"예체능","majors":"공연예술학과, 전시·공간디자인학과","mbtiF":["ESFP"],"enneaF":[4],"hollandF":["A"],"kuseiF":[9],"mx":["화SP"],"fpF":["반기"],"miF":["지체율동 지능","음악 지능","자연관찰 지능"]},
{"n":20,"job":"커뮤니티 매니저(온·오프라인)","role":"공통 관심사로 사람들을 연결하고 활력 부여","elem":"화","risk":"낮음","star":4,"gods":["겁재"],"draft":false,"group":"문과","majors":"미디어커뮤니케이션학과, 사회학과, 관광학과","mbtiF":["ENFP"],"enneaF":[],"hollandF":["S"],"kuseiF":[4],"mx":[],"fpF":["정기"],"miF":["대인관계 지능"]},
{"n":21,"job":"시니어 실버타운·케어 레지던스 운영자","role":"주거·의료·돌봄이 결합된 초고령 복합 공간 관리","elem":"토","risk":"낮음","star":5,"gods":["편재"],"draft":false,"group":"문과","majors":"사회복지학과, 간호학과, 호텔경영학과","mbtiF":["ESFJ"],"enneaF":[],"hollandF":["E"],"kuseiF":[2],"mx":["토SJ"],"fpF":["정기","쌍기"],"miF":["대인관계 지능"]},
{"n":22,"job":"스마트시티·도시 인프라 총괄 매니저","role":"교통·에너지·주거 데이터 통합 및 도시 안정 관리","elem":"토","risk":"낮음","star":5,"gods":["정관"],"draft":false,"group":"이과","majors":"도시공학과, 교통공학과, 행정학과","mbtiF":["ENTJ"],"enneaF":[8],"hollandF":[],"kuseiF":[5],"mx":["토NT"],"fpF":["두형","쌍기"],"miF":["공간 지능"]},
{"n":23,"job":"데이터센터 구축 및 인프라 운영자","role":"AI 시대 핵심 자산인 방대한 데이터 보관·유지","elem":"토","risk":"낮음","star":5,"gods":["정재"],"draft":false,"group":"이과","majors":"컴퓨터공학과, 전기공학과, 건축설비 관련 학과","mbtiF":["ISTJ"],"enneaF":[],"hollandF":["C"],"kuseiF":[],"mx":["토SJ"],"fpF":["호형"],"miF":["논리수리 지능"]},
{"n":24,"job":"B2B 융합 중개·비즈니스 매칭 전문가","role":"이종 산업 기업 간 연결을 통한 신규 가치 창출","elem":"토","risk":"낮음","star":4,"gods":["편재","겁재"],"draft":false,"group":"문과","majors":"경영학과, 무역학과, 산업공학과","mbtiF":["ENTP"],"enneaF":[3],"hollandF":["E"],"kuseiF":[4],"mx":["토NT"],"fpF":["쌍기"],"miF":["대인관계 지능"]},
{"n":25,"job":"신뢰 기반 커뮤니티·로컬 크리에이터","role":"지역 특색을 살린 주거·관광·상권 공간 기획","elem":"토","risk":"낮음","star":4,"gods":["편재"],"draft":true,"group":"문과","majors":"관광학과, 문화콘텐츠학과, 도시계획학과","mbtiF":["ESFJ"],"enneaF":[7],"hollandF":[],"kuseiF":[8],"mx":["토NF","토SP"],"fpF":["정기","쌍기"],"miF":["공간 지능"]},
{"n":26,"job":"디지털 유산·자산 신탁 관리자","role":"부동산·금융 및 디지털 기록·계정의 안전한 승계","elem":"토","risk":"낮음","star":4,"gods":["정재"],"draft":false,"group":"문과","majors":"법학과, 금융학과, 세무학과","mbtiF":["ISTJ"],"enneaF":[6],"hollandF":["C"],"kuseiF":[8],"mx":["토SJ"],"fpF":["호형"],"miF":["논리수리 지능"]},
{"n":27,"job":"노인·장애인 통합 돌봄 코디네이터","role":"돌봄 로봇과 인간 요양보호사 역할 조율 및 케어","elem":"토","risk":"낮음","star":5,"gods":["식신"],"draft":false,"group":"문과","majors":"사회복지학과, 간호학과, 작업치료학과","mbtiF":["ISFJ"],"enneaF":[2],"hollandF":["S"],"kuseiF":[2],"mx":["토SP"],"fpF":["정기"],"miF":["대인관계 지능","지체율동 지능"]},
{"n":28,"job":"공급망(SCM) 위기 관리 전문가","role":"기후·국제 분쟁 속 원자재·물류 완충 지대 설계","elem":"토","risk":"보통","star":4,"gods":["정재"],"draft":false,"group":"문과","majors":"물류학과, 산업공학과, 무역학과","mbtiF":["ESTJ"],"enneaF":[6],"hollandF":["C"],"kuseiF":[5],"mx":["수SJ"],"fpF":["호형","쌍기"],"miF":["논리수리 지능"]},
{"n":29,"job":"부동산 프롭테크(PropTech) 자산 관리사","role":"AI 시세 분석과 공간 활용 기술 결합, 자산 가치 극대화","elem":"토","risk":"보통","star":4,"gods":["편재"],"draft":false,"group":"문과","majors":"부동산학과, 금융학과, 데이터사이언스학과","mbtiF":["ESTJ"],"enneaF":[],"hollandF":[],"kuseiF":[8],"mx":[],"fpF":["쌍기"],"miF":["공간 지능"]},
{"n":30,"job":"식품 안전·영양 밸런스 컨설턴트","role":"개인 체질·건강 데이터 기반 식단 및 건기식 조율","elem":"토","risk":"보통","star":4,"gods":["식신"],"draft":true,"group":"이과","majors":"식품영양학과, 식품공학과","mbtiF":["ISFJ"],"enneaF":[1],"hollandF":[],"kuseiF":[2],"mx":[],"fpF":["호형"],"miF":["자연변식 지능"]},
{"n":31,"job":"휴머노이드·산업용 로봇 유지보수 엔지니어","role":"공장·병원·가정용 로봇 하드웨어 정밀 수리·관리","elem":"금","risk":"낮음","star":5,"gods":["비견"],"draft":false,"group":"이과","majors":"로봇공학과, 기계공학과, 메카트로닉스학과","mbtiF":["ISTP"],"enneaF":[],"hollandF":["R"],"kuseiF":[8],"mx":["금SP"],"fpF":["호형"],"miF":["지체조작 지능"]},
{"n":32,"job":"AI 윤리·알고리즘 감사관(검증가)","role":"AI 편향성·오류·법적 책임 감사 및 최종 승인","elem":"금","risk":"낮음","star":5,"gods":["정관"],"draft":false,"group":"문과","majors":"철학과, 법학과, 인공지능학과","mbtiF":["INTP"],"enneaF":[1],"hollandF":["C"],"kuseiF":[6],"mx":["금NT","금NF"],"fpF":["호형","반기"],"miF":["논리수리 지능"]},
{"n":33,"job":"사이버 보안·딥페이크 방어 전문가","role":"고도화된 AI 해킹 및 가짜 영상·음성 범죄 방어","elem":"금","risk":"낮음","star":5,"gods":["편관"],"draft":false,"group":"이과","majors":"정보보호학과, 컴퓨터공학과","mbtiF":["ISTJ"],"enneaF":[5,6],"hollandF":["C"],"kuseiF":[1],"mx":["금SJ"],"fpF":["호형"],"miF":["자연관찰 지능"]},
{"n":34,"job":"AI·데이터·지식재산권(IP) 전문 변호사","role":"AI 창작물 저작권 및 자율주행·의료 사고 책임 대응","elem":"금","risk":"낮음","star":5,"gods":["정관"],"draft":false,"group":"문과","majors":"법학과 등 학부 → 법학전문대학원","mbtiF":["ENTJ"],"enneaF":[8],"hollandF":["E"],"kuseiF":[6],"mx":["금NT"],"fpF":["두형"],"miF":["언어 지능"]},
{"n":35,"job":"정밀의학·로봇 수술 전문의(및 기기 전문가)","role":"AI 진단과 수술 로봇을 결합한 오차 없는 치료 집도","elem":"금","risk":"낮음","star":5,"gods":["편관"],"draft":false,"group":"이과","majors":"의예과, 의공학과","mbtiF":["ESTP"],"enneaF":[],"hollandF":[],"kuseiF":[],"mx":["금SP"],"fpF":["호형","두형"],"miF":["지체조작 지능"]},
{"n":36,"job":"퀀트·AI 리스크 관리 금융 전문가","role":"자동화 금융 시장의 극단적 위기 통제 및 자산 방어","elem":"금","risk":"보통","star":4,"gods":["정재","편재"],"draft":false,"group":"문과","majors":"금융공학과, 수학과, 통계학과","mbtiF":["ESTP"],"enneaF":[],"hollandF":[],"kuseiF":[7],"mx":[],"fpF":["호형","두형"],"miF":["논리수리 지능"]},
{"n":37,"job":"자율주행·UAM(도심항공교통) 관제 및 정비사","role":"자율주행차·드론 택시 안전 기준 점검 및 현장 정비","elem":"금","risk":"낮음","star":5,"gods":["편관"],"draft":false,"group":"이과","majors":"항공교통학과, 드론·모빌리티학과, 기계공학과","mbtiF":["ESTJ"],"enneaF":[8],"hollandF":["R"],"kuseiF":[6],"mx":["금SJ"],"fpF":["호형","두형"],"miF":["공간 지능","지체율동 지능"]},
{"n":38,"job":"반도체·정밀기계 공정 자동화 엔지니어","role":"초미세 공정 불량 제어 및 수율 극대화 현장 기술","elem":"금","risk":"낮음","star":5,"gods":["정재"],"draft":true,"group":"이과","majors":"반도체공학과, 기계공학과, 자동화 관련 학과","mbtiF":[],"enneaF":[],"hollandF":[],"kuseiF":[],"mx":[],"fpF":["호형"],"miF":["지체조작 지능"]},
{"n":39,"job":"기업 구조조정·위기 대응 컨설턴트","role":"급변하는 산업 속 기업 군더더기 제거 및 생존 결단","elem":"금","risk":"낮음","star":4,"gods":["편관"],"draft":false,"group":"문과","majors":"경영학과, 회계학과","mbtiF":["ENTJ"],"enneaF":[6,8],"hollandF":["E"],"kuseiF":[5],"mx":["금NF"],"fpF":["두형"],"miF":["대인관계 지능"]},
{"n":40,"job":"디지털 포렌식·금융 사기 추적 전문가","role":"가상자산·AI 악용 신종 범죄 흔적 정밀 수사·분석","elem":"금","risk":"낮음","star":5,"gods":["편관"],"draft":true,"group":"이과","majors":"사이버보안학과, 경찰행정학과, 회계학과","mbtiF":["ISTP"],"enneaF":[],"hollandF":["I"],"kuseiF":[],"mx":["금SP"],"fpF":["호형","반기"],"miF":["자연관찰 지능"]},
{"n":41,"job":"빅데이터 전략가·인사이트 분석가","role":"방대한 데이터 속 숨은 패턴과 인간적 사업 기회 포착","elem":"수","risk":"보통","star":5,"gods":["편인"],"draft":true,"group":"이과","majors":"통계학과, 데이터사이언스학과","mbtiF":[],"enneaF":[5],"hollandF":["I"],"kuseiF":[1],"mx":[],"fpF":["쌍기"],"miF":["논리수리 지능","자연관찰 지능"]},
{"n":42,"job":"글로벌 이커머스·초국경 물류 설계자","role":"국경 없는 디지털 상거래 최적 유통·배송 경로 설계","elem":"수","risk":"보통","star":4,"gods":["편재"],"draft":false,"group":"문과","majors":"무역학과, 물류학과, 경영학과","mbtiF":["ESTP"],"enneaF":[8],"hollandF":["E"],"kuseiF":[4],"mx":["수SP"],"fpF":["쌍기"],"miF":["언어 지능"]},
{"n":43,"job":"우주 산업·위성 데이터 활용 전문가","role":"저궤도 위성 통신·관측 데이터의 기상·농업·국방 접목","elem":"수","risk":"낮음","star":5,"gods":["편인"],"draft":true,"group":"이과","majors":"항공우주공학과, 천문우주학과, 공간정보 관련 학과","mbtiF":["INTJ"],"enneaF":[],"hollandF":[],"kuseiF":[6],"mx":[],"fpF":["두형"],"miF":["공간 지능"]},
{"n":44,"job":"해양 자원·해수 담수화·수자원 관리 전문가","role":"기후 위기 물 부족 해결 및 해양 에너지 개발","elem":"수","risk":"낮음","star":5,"gods":["정재"],"draft":true,"group":"이과","majors":"해양학과, 환경공학과","mbtiF":[],"enneaF":[],"hollandF":["R"],"kuseiF":[1],"mx":["수SJ","수SP"],"fpF":["쌍기"],"miF":["자연변식 지능"]},
{"n":45,"job":"크로스도메인(이종 산업) 융합 연구원","role":"명리·심리·뇌과학·AI 등 이질적 학문 연결·융합","elem":"수","risk":"낮음","star":5,"gods":["편인"],"draft":false,"group":"문과","majors":"인지과학 관련 학과, 심리학과, 자유전공학부","mbtiF":["INTP"],"enneaF":[5],"hollandF":["I"],"kuseiF":[9],"mx":["수NT"],"fpF":["반기","쌍기"],"miF":["자기이해 지능","논리수리 지능"]},
{"n":46,"job":"미래 예측·트렌드 시나리오 플래너","role":"기술·인구·경제 흐름 분석 및 5~10년 뒤 전략 수립","elem":"수","risk":"낮음","star":4,"gods":["편인"],"draft":false,"group":"문과","majors":"사회학과, 경제학과, 산업공학과","mbtiF":["INTJ"],"enneaF":[],"hollandF":[],"kuseiF":[9],"mx":["수NT"],"fpF":["반기","두형"],"miF":["논리수리 지능","자연관찰 지능"]},
{"n":47,"job":"디지털 노마드·글로벌 원격 팀 매니저","role":"전 세계 분산 인재들의 시차·문화 초월 협업 리더십","elem":"수","risk":"낮음","star":4,"gods":["비견"],"draft":true,"group":"문과","majors":"경영학과, 국제학부","mbtiF":["ENFJ"],"enneaF":[9],"hollandF":[],"kuseiF":[],"mx":["수NF"],"fpF":["쌍기"],"miF":["대인관계 지능"]},
{"n":48,"job":"지하·해저 인프라 및 수질 정화 엔지니어","role":"도시 상하수도, 수질 오염 복원, 친환경 수처리 설계","elem":"수","risk":"낮음","star":5,"gods":["비견"],"draft":true,"group":"이과","majors":"토목공학과, 환경공학과","mbtiF":[],"enneaF":[],"hollandF":["R"],"kuseiF":[1],"mx":[],"fpF":["호형"],"miF":["지체조작 지능","자연변식 지능"]},
{"n":49,"job":"심층 리서치·인문사회 통찰 작가(큐레이터)","role":"AI의 표면적 정보를 걸러내고 깊은 지혜와 맥락 전달","elem":"수","risk":"낮음","star":4,"gods":["식신"],"draft":false,"group":"문과","majors":"인문학부, 문헌정보학과, 사회학과","mbtiF":["INFP"],"enneaF":[],"hollandF":[],"kuseiF":[],"mx":["수NF"],"fpF":["반기"],"miF":["자기이해 지능","언어 지능"]},
{"n":50,"job":"글로벌 헬스케어·의료 관광 코디네이터","role":"국경을 넘어 최적의 의료 서비스와 휴양 연결","elem":"수","risk":"낮음","star":4,"gods":["편재"],"draft":true,"group":"문과","majors":"간호학과, 보건행정학과, 관광학과","mbtiF":["ESFJ"],"enneaF":[2],"hollandF":[],"kuseiF":[],"mx":[],"fpF":["정기","쌍기"],"miF":["대인관계 지능"]}];
W.FUTURE_FP={};
const GOD_GROUP={"편인":"인성","정인":"인성","편관":"관성","정관":"관성","식신":"식상","상관":"식상","편재":"재성","정재":"재성","비견":"비겁","겁재":"비겁"};
const ELEM_KUSEI={"목":[3,4],"화":[9],"토":[2,5,8],"금":[6,7],"수":[1]}, ELEM_HOL={"목":"SI","화":"AS","토":"CSE","금":"RCE","수":"IE"};
const branchGod = (dayStem, b) => S.tenGod10(dayStem, S.BRANCH_ELEM[b], S.branchIsYang(b));
const stemGod = (dayStem, s) => S.tenGod10(dayStem, S.STEM_ELEM[s], s%2===0);
const tempOf=()=>'', mbtiFn=()=>null;
function yearStar(Y){ const r=(11-(Y%9))%9; return r===0?9:r; }
function monthStar(yearBranch, monthBranch){
  const start = [0,3,6,9].includes(yearBranch)?8 : [4,10,1,7].includes(yearBranch)?5 : 2;
  const i=(monthBranch-2+12)%12; return ((start-1-i)%9+9)%9+1;
}
const LOSHU=[[4,9,2],[3,5,7],[8,1,6]];
function board(center){ return LOSHU.map(r=>r.map(base=>((base-5+center-1)%9+9)%9+1)); }
function palaceOf(center, star){ for(let r=0;r<3;r++)for(let c=0;c<3;c++){ if(board(center)[r][c]===star) return LOSHU[r][c]; } }
function tenGodCount(saju, hasTime){ // 원국 8글자(일간 제외) 십성 분포
  const cnt={}; const add=g=>{cnt[g]=(cnt[g]||0)+1;};
  const ps=[saju.year,saju.month,saju.day].concat(hasTime?[saju.hour]:[]);
  ps.forEach((p,i)=>{ if(!(p===saju.day)) add(stemGod(saju.day.stem,p.stem)); add(branchGod(saju.day.stem,p.branch)); });
  return cnt;
}
function scoreFuture(r){
  const ys=r.ys, dayElem=S.STEM_ELEM[r.saju.day.stem], grp=e=>e?S.elementRelationGroup(dayElem,e):null, r1=v=>Math.round(v*10)/10;
  const byeongG=grp(ys.gisin), W4=[["용신",ys.yongsin,5],["희신",ys.huisin,3],["약신",ys.yaksin,2],["병신",ys.gisin,-4]];
  // 구성: 본명성(무엇) · 월명성(무기) · 경사성(틈새 = 월반에서 본명성이 든 궁의 별, 중궁이면 없음)
  const st=r.kusei.stars, gp=palaceOf(st.month, st.year), gyeong=gp===5?null:gp;
  const K=[["본명성",st.year,2],["월명성",st.month,1.3],["경사성",gyeong,0.7]];
  // 실제 검사 결과만
  const mb=r.actual.mbti||null, en=Number(r.actual.ennea)||null, H=r.actual.holland?r.actual.holland.split(""):[], tp=tempOf(mb);
  // 지문: 주인격 엄지(오른손잡이는 왼손) · 보조 엄지. 와이튜브 검사지 5번과 같은 기준. fpThumb = 결과지 앱에서 넘기는 값
  const fpT=(()=>{ const t=r.inp.fpThumb; if(t&&t.main) return {main:t.main,sub:t.sub||null}; if(!r.fp) return null; if(r.fp.quick) return {main:r.fp.mainT5,sub:null};
    const g=id=>{ const x=r.fp.fingers.find(f=>f.id===id); return x?x.t5:null; }; const L=g("L1"),R=g("R1"); return L||R?{main:L||R,sub:L?R:null}:null; })();
  // 열 손가락 자료가 있으면 다중지능 상위 3개도 반영 (강도가 모두 비슷해 순위를 가릴 수 없으면 쓰지 않음)
  const miAll=(r.fp&&r.fp.mi&&r.fp.fingers.length===10)?r.fp.fingers.slice().sort((a,b)=>b.w-a.w):[];
  const miTop=miAll.length&&miAll[2].w>miAll[3].w+1e-9?miAll.slice(0,3).map(x=>x.mi):[];
  // 역할(십신): 앞으로 일할 시기의 대운. 45세 이하 = 20~45세, 그 뒤 = 지금부터 15년
  const now=r.inp.base.y-r.inp.y+1, from=now>45?now:20, to=now>45?now+15:45, g10={};
  r.daewoon.forEach(d=>{ const ov=Math.max(0,Math.min(d.startAge+10,to)-Math.max(d.startAge,from))/10; if(ov>0) g10[d.god]=(g10[d.god]||0)+ov*(0.7+d.level/10); });
  const mx=Math.max(...Object.values(g10),0.01), tm=Math.max(...Object.values(r.tg),1);
  const fit=ys.isStrong?["식상","재성"]:["인성","비겁"];
  const ranked=W.FUTURE_JOBS.map(j=>{ const why=[], pt={};
    const role4=W4.find(x=>x[1]===j.elem); pt.업종=role4?role4[2]:0; if(role4) why.push(role4[0]+" "+j.elem+" 업종");
    const ok=j.gods.filter(g=>GOD_GROUP[g]!==byeongG);
    const dw=Math.max(0,...ok.map(g=>(g10[g]||0)/mx)), na=Math.max(0,...ok.map(g=>(r.tg[g]||0)/tm)); pt.역할=3*dw+1.5*na;
    if(dw>=0.5) why.push("대운 "+ok.slice().sort((a,b)=>(g10[b]||0)-(g10[a]||0))[0]); else if(na>=0.5) why.push("원국 "+ok.slice().sort((a,b)=>(r.tg[b]||0)-(r.tg[a]||0))[0]);
    if(ok.some(g=>fit.includes(GOD_GROUP[g]))){ pt.역할+=1.5; }
    pt.구성=0; const kh=[]; K.forEach(([nm,s,w])=>{ if(!s) return; if(j.kuseiF.includes(s)){ pt.구성+=w; kh.push(nm); } else if(ELEM_KUSEI[j.elem].includes(s)) pt.구성+=w/2; }); if(kh.length) why.push(kh.join("·"));
    pt.심리=0; if(mb){ if(j.mbtiF.includes(mb)){ pt.심리+=2; why.push(mb); } else if(j.mx.includes(j.elem+tp)) pt.심리+=1; }
    if(en&&j.enneaF.includes(en)){ pt.심리+=1.5; why.push("에니어그램 "+en); }
    const hh=[]; H.slice(0,3).forEach((c,i)=>{ const w=[2,1.3,0.7][i]; if(j.hollandF.includes(c)){ pt.심리+=w; hh.push(c); } else if(ELEM_HOL[j.elem].includes(c)) pt.심리+=w/2; }); if(hh.length) why.push("홀랜드 "+hh.join(""));
    pt.지문=0; if(fpT){ const fh=[]; if(j.fpF.includes(fpT.main)){ pt.지문+=1.5; fh.push(fpT.main); } if(fpT.sub&&j.fpF.includes(fpT.sub)){ pt.지문+=0.8; if(fpT.sub!==fpT.main) fh.push(fpT.sub); } if(fh.length) why.push("지문 "+fh.join("·")); }
    pt.다중지능=0; const mh=[]; miTop.forEach((m,i)=>{ if(j.miF.includes(m)){ pt.다중지능+=[0.8,0.5,0.3][i]; mh.push(m.replace(" 지능","")); } }); if(mh.length) why.push("다중지능 "+mh.join("·"));
    pt.전망=(j.star===5?0.5:0)+(j.risk==="낮음"?0.3:0);
    const raw=Object.values(pt).reduce((a,b)=>a+b,0); Object.keys(pt).forEach(k=>pt[k]=r1(pt[k]));
    return Object.assign({},j,{score:r1(raw),raw,pt,why}); }).sort((a,b)=>b.raw-a.raw||(a.draft?1:0)-(b.draft?1:0)||a.n-b.n);
  const ws=Object.entries(W.FUTURE_WORK).map(([k,v])=>[k,v.gods.reduce((a,g)=>a+(r.tg[g]||0)/tm+(g10[g]||0)/mx,0)/v.gods.length*Math.sqrt(v.gods.length)]).sort((a,b)=>b[1]-a[1]);
  const w0=W.FUTURE_WORK[ws[0][0]];
  return {ranked, miTop, top3:ranked.filter(j=>j.risk==="낮음").slice(0,3), field:ys.yongsin, way:ys.huisin, fix:ys.yaksin, avoid:ys.gisin, span:[from,to],
    stars:{year:st.year,month:st.month,gyeong}, tests:{mbti:mb,ennea:en,holland:H.join("")||null}, fn:mb?mbtiFn(mb):null, fp:fpT&&{main:fpT.main,sub:fpT.sub,what:W.FUTURE_FP[fpT.main].do,how:fpT.sub?W.FUTURE_FP[fpT.sub].do:null,fix:W.FUTURE_FP[fpT.main].fix},
    work:Object.assign({name:ws[0][0], enneaMatch:en?w0.ennea.includes(en):null},w0), mainGod:Object.keys(r.tg).sort((a,b)=>r.tg[b]-r.tg[a])[0]};
}
function level(dayStem,b){ return (dayStem%2===0?W.SIMMYEONG.yang:W.SIMMYEONG.yin)[S.twelveStage(dayStem,b)]; }
window.FutureJobs=function(saju, ys, hasTime, birthYear, baseYear){
  const whoCtl=e=>Object.keys(S.CONTROLS).find(k=>S.CONTROLS[k]===e), gisin=whoCtl(ys.yongsin);
  return scoreFuture({ saju, ys:Object.assign({},ys,{gisin, yaksin:whoCtl(gisin)}), tg:tenGodCount(saju,hasTime),
    kusei:{stars:{year:yearStar(saju.sajuYear), month:monthStar(saju.year.branch,saju.month.branch)}},
    actual:{}, fp:null, inp:{y:birthYear, base:{y:baseYear}},
    daewoon:saju.daewoon.map(dw=>{ const gz=S.gzFromIndex(dw.idx); return {startAge:dw.startAge, level:level(saju.day.stem,gz.branch), god:branchGod(saju.day.stem,gz.branch)}; }) });
};
window.FutureJobs.FIELD=W.FUTURE_FIELD;
})();
