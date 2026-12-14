import type { Project } from "./project.types";

export const globalNomad = {
  slug: "global-nomad",
  title: "GlobalNomad",
  summary: "체험 검색과 예약, 제공자 관리를 연결한 팀 프로젝트",
  description:
    "원하는 체험을 검색하고 예약하며, 체험 제공자는 상품과 예약 상태를 관리할 수 있는 양방향 플랫폼입니다.",
  focus: "팀 협업과 인증 흐름",
  type: "팀 프로젝트",
  role: "프론트엔드 · 인증 및 공통 UI",
  technologies: ["React", "TypeScript", "TanStack Query", "Zustand", "Kakao OAuth"],
  image: {
    src: "/images/projects/global-nomad.png",
    alt: "GlobalNomad 체험 예약 서비스 소개 이미지",
  },
  links: {
    github: "https://github.com/Codeit-FE19-Part4-Team6/GlobalNomad",
    website: "https://global-nomad-two.vercel.app",
  },
  problem:
    "검색과 예약, 상품 관리가 한 제품에 모인 만큼 로그인 상태와 서버 데이터가 여러 화면에서 일관되게 이어져야 했습니다. 여러 사람이 동시에 만드는 환경에서도 같은 기준으로 기능을 연결할 협업 구조가 필요했습니다.",
  contributions: [
    "회원가입과 로그인 API, 입력 검증, 카카오 OAuth를 연결해 인증 진입 흐름을 구현했습니다.",
    "서버 상태 조회를 TanStack Query로 정리하고 사용자 피드백을 위한 스낵바와 알림 UI를 개선했습니다.",
    "공통 컴포넌트와 반응형 화면을 만들고 PR 단위로 팀원과 변경 사항을 검토하며 기능을 합쳤습니다.",
  ],
  challenges: [
    {
      title: "인증 상태와 서버 응답을 여러 화면에 일관되게 전달하기",
      context:
        "로그인, 회원가입, 소셜 로그인은 화면이 달라도 같은 사용자 상태와 오류 기준을 공유해야 합니다.",
      action:
        "인증 API와 입력 검증을 분리하고, 카카오 OAuth 이후의 사용자 정보 흐름까지 같은 상태 기준으로 연결했습니다.",
      outcome:
        "인증 방식이 달라도 이후 화면이 같은 사용자 상태를 사용할 수 있는 흐름을 만들었습니다.",
    },
    {
      title: "서버 상태를 화면마다 다시 구현하지 않기",
      context:
        "조회와 갱신 로직이 컴포넌트에 흩어지면 로딩, 오류, 새로고침 규칙이 화면마다 달라집니다.",
      action:
        "데이터 조회 로직을 TanStack Query 기반으로 옮기고 쿼리 키와 갱신 흐름을 기능 단위로 정리했습니다.",
      outcome:
        "서버 데이터의 로딩과 갱신 규칙을 한곳에서 읽고 재사용할 수 있게 했습니다.",
    },
    {
      title: "팀의 변경 사항을 안전하게 합치기",
      context:
        "공통 헤더와 알림처럼 여러 화면이 사용하는 코드는 작은 변경도 팀원 작업에 영향을 줍니다.",
      action:
        "공통 UI의 역할을 나누고, PR 설명과 리뷰를 통해 영향 범위를 확인한 뒤 작은 단위로 병합했습니다.",
      outcome:
        "개별 기능을 만들면서도 공통 화면의 사용 규칙을 팀이 함께 맞출 수 있었습니다.",
    },
  ],
  results: [
    "체험 검색과 예약, 제공자 관리로 이어지는 주요 서비스 흐름을 팀과 함께 완성했습니다.",
    "일반 로그인과 카카오 OAuth, 서버 상태 관리, 사용자 피드백 UI를 제품 흐름 안에서 연결했습니다.",
    "공통 컴포넌트와 PR 리뷰를 통해 여러 사람의 기능을 하나의 반응형 웹으로 통합했습니다.",
  ],
  retrospective:
    "팀 프로젝트에서는 내가 만든 코드의 완성도만큼 다른 사람이 이해하고 안전하게 바꿀 수 있는 경계가 중요했습니다. 작은 PR과 명확한 상태 책임이 협업 속도와 사용자 경험을 함께 지킨다는 점을 배웠습니다.",
} as const satisfies Project;
