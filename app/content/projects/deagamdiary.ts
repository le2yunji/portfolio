import type { Project } from "./project.types";

export const deagamdiary = {
  slug: "deagamdiary",
  title: "나는야 말하는 감자",
  summary: "대학생 감자 '대감이'의 일상을 담은 3D 인터랙티브 웹",
  description:
    "감자 캐릭터를 움직여 3D 공간을 탐색하고, 선택에 따라 다른 장면과 결말을 만나는 졸업 전시 웹 게임입니다.",
  focus: "단계적 로딩과 에셋 최적화",
  type: "졸업 팀 프로젝트",
  role: "프론트엔드 · 3D 웹 경험",
  technologies: [
    "React",
    "TypeScript",
    "React Three Fiber",
    "GSAP",
    "Cloudflare R2",
  ],
  image: {
    src: "/images/projects/deagamdiary.png",
    alt: "나는야 말하는 감자 웹 게임 공식 포스터",
  },
  links: {
    github: "https://github.com/le2yunji/deagamdiary_react",
    website: "https://iamtalkingpotato.vercel.app",
  },
  problem:
    "3D 모델과 영상, 이미지가 한꺼번에 필요해 첫 화면에서 모든 에셋을 받으면 기다림이 길어질 수 있었습니다. 이야기의 흐름은 지키면서 지금 필요한 장면부터 보여주는 로딩 전략이 필요했습니다.",
  contributions: [
    "인트로, 캐릭터 이동, 3D 장면과 여러 결말로 이어지는 웹 게임 흐름을 구현했습니다.",
    "초기 장면과 이후 장면의 에셋을 나눠 필요한 시점에 불러오는 단계적 로딩을 적용했습니다.",
    "큰 이미지와 모델을 압축하고 Cloudflare R2로 분리해 애플리케이션 배포와 에셋 전달을 나눴습니다.",
  ],
  challenges: [
    {
      title: "첫 장면에 필요한 에셋만 먼저 전달하기",
      context:
        "모든 3D 모델과 영상을 처음부터 받으면 사용자는 이야기를 시작하기 전에 오래 기다려야 합니다.",
      action:
        "첫 화면에 필요한 에셋과 이후 장면의 에셋을 구분하고, 다음 장면은 흐름에 맞춰 뒤에서 불러오도록 구성했습니다.",
      outcome:
        "전체 에셋 준비를 기다리지 않고 첫 장면으로 진입할 수 있는 구조를 만들었습니다.",
    },
    {
      title: "큰 에셋과 애플리케이션 배포를 분리하기",
      context:
        "큰 파일이 애플리케이션 저장소와 배포 결과에 함께 묶이면 배포와 에셋 교체가 무거워집니다.",
      action:
        "이미지와 모델을 압축하고 큰 에셋은 Cloudflare R2에서 전달하도록 경로를 분리했습니다.",
      outcome:
        "코드 배포와 에셋 전달을 분리해 각 부분을 독립적으로 관리할 수 있게 했습니다.",
    },
    {
      title: "장면 전환 전에 누락된 파일 찾기",
      context:
        "3D 장면은 파일 하나가 빠져도 실제 실행 시점까지 문제를 발견하기 어렵습니다.",
      action:
        "에셋 경로와 파일 존재 여부를 확인하는 검사 절차를 두고 배포 전에 누락을 확인했습니다.",
      outcome:
        "장면을 직접 끝까지 실행하기 전에도 기본적인 에셋 오류를 먼저 찾을 수 있게 했습니다.",
    },
  ],
  results: [
    "3D 탐색과 선택, 여러 결말로 이어지는 웹 게임 흐름을 브라우저에서 구현했습니다.",
    "단계적 로딩과 외부 에셋 저장소를 이용해 첫 진입 경로와 큰 파일 전달을 분리했습니다.",
    "에셋 검사 절차와 배포된 서비스로 장면 구성 결과를 확인할 수 있게 했습니다.",
  ],
  retrospective:
    "3D 웹에서는 화면 코드만큼 에셋의 크기와 불러오는 순서가 중요했습니다. 사용자가 지금 보는 장면을 기준으로 리소스 우선순위를 정하면 복잡한 경험도 작은 단계로 나눠 전달할 수 있다는 점을 배웠습니다.",
} as const satisfies Project;
