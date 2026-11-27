import {
  ArrowDownRight,
  ArrowUpRight,
  Quote,
  Sparkles,
} from 'lucide-react';

import { ContactMenu } from '@/components/contact-menu';
import { NonBreakingText } from '@/components/non-breaking-text';
import { SiteHeader } from '@/components/site-header';

export const dynamic = 'force-static';

const skills = [
  {
    group: 'Frontend core',
    title: 'Основы фронтенда',
    tools: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript'],
  },
  {
    group: 'Frameworks & state',
    title: 'Фреймворки и состояние',
    tools: ['React', 'Redux Toolkit', 'Vue 3', 'Pinia', 'Starlight', 'Astro'],
  },
  {
    group: 'Tooling',
    title: 'Сборка и пакеты',
    tools: ['Vite', 'Webpack', 'npm'],
  },
  {
    group: 'Version control',
    title: 'Контроль версий',
    tools: ['Git', 'GitHub'],
  },
  {
    group: 'Product delivery',
    title: 'Продуктовая разработка',
    tools: ['Feature Flags', 'A/B testing', 'CMS'],
  },
  {
    group: 'Backend',
    title: 'Бэкенд',
    tools: ['Node.js', 'Django'],
  },
  {
    group: 'Data',
    title: 'Базы данных',
    tools: ['PostgreSQL', 'SQLite'],
  },
  {
    group: 'Workflow',
    title: 'Техменеджмент и AI',
    tools: ['Atlassian Jira', 'Яндекс Трекер', 'Claude Code', 'Cursor', 'Codex'],
  },
];

const jobs = [
  {
    period: 'Март 2023 — Сентябрь 2026',
    duration: '3 года и 7 месяцев',
    company: 'Яндекс Практикум',
    role: 'Фронтенд-разработчик',
    intro: 'Разрабатывала страницы, интерфейсы, сервисы, проектировала и запускала решения под ключ, автоматизировала процессы. Вела задачи от постановки и выбора технических средств до релиза и дальнейшего масштабирования.',
    sections: [
      {
        title: 'Разработка',
        duties: [
          <>
            Разработала <a href="https://practicum.yandex.ru/" target="_blank" rel="noreferrer">главную страницу Яндекс Практикума</a>{' и\u00A0'}
            <a href="https://practicum.yandex.kz/" target="_blank" rel="noreferrer">главную страницу Практикума в Казахстане</a> — ключевые точки входа для всего трафика.
          </>,
          'Создала библиотеку переиспользуемых UI-компонентов, которые работают на 350+ продуктовых страницах в проде.',
          'Собрала и запустила несколько десятков лендингов курсов: проектировала техническое решение, реализовывала компоненты на TypeScript и React, настраивала маршрутизацию.',
          <>
            Разработала интерактивную <a href="https://practicum.yandex.ru/promo/ai-course-quiz/" target="_blank" rel="noreferrer">страницу подбора курсов</a> на чистом JavaScript.
          </>,
          'Реализовывала адаптивную кроссбраузерную вёрстку и интеграцию с REST API, CMS и внутренними сервисами.',
          'Участвовала в запуске направления высшего образования Яндекс Практикума: разрабатывала продуктовые страницы и баннеры для рекламных кампаний.',
          'Участвовала в выводе сервиса на международный домен.',
        ],
      },
      {
        title: 'Автоматизация и процессы',
        duties: [
          'Разработала сервис автоматического запуска новых продуктов: заменила ручной процесс через 7 админок на одну форму, убрала зависимость от технического специалиста и минимизировала ошибки за счёт исключения человеческого фактора.',
          'Автоматизировала рутинные процессы команды через очереди, триггеры и внутренние инструменты.',
          'Настраивала дашборды, воркфлоу и инструменты управления разработкой.',
        ],
      },
      {
        title: 'Технический менеджмент',
        duties: [
          'Декомпозировала задачи, оценивала сложность, планировала загрузку, координировала релизы и контролировала зависимости.',
          'Проводила A/B-тесты и продуктовые эксперименты совместно с аналитиками и маркетингом.',
          'Стандартизировала подходы к разработке, подготовила внутренние гайды и документацию.',
          'Проводила code review и онбординг новых сотрудников.',
        ],
      },
    ],
    highlights: [
      '350+ продуктовых страниц используют созданную библиотеку UI-компонентов.',
      '7 админок заменены одной формой автоматического запуска новых продуктов.',
    ],
  },
  {
    period: 'Март 2021 — декабрь 2022',
    duration: '1 год и 10 месяцев',
    company: 'Lesta Games',
    role: 'Веб-разработчик',
    intro: 'Wargaming — международная GameDev-компания, в 2022 году реструктурированная в Lesta Games. Работала в распределённой международной команде; все процессы и документация велись на английском языке.',
    sections: [
      {
        title: 'Wargaming Game Center',
        note: 'Игровой лончер · 200+ млн зарегистрированных пользователей',
        duties: [
          'Управляла настройкой лончера для игровых тестов в разных регионах и условиях: конфигурация, промо-материалы, гайды и пользовательский контент.',
          'Улучшала функциональность и UI лончера на HTML, CSS и JavaScript.',
          'Поддерживала локализацию контента на 5 языков.',
        ],
      },
      {
        title: 'Веб-разработка',
        duties: [
          'Разрабатывала маркетинговые лендинги и кастомные страницы для игровых активностей.',
          'Спроектировала и реализовала портал игрового проекта с нуля: структура, бизнес-логика, MVP и адаптивная вёрстка.',
          'Интегрировала портал с CMS на Django, настроила роли доступа и подготовила документацию для контент-менеджеров.',
        ],
      },
    ],
    highlights: [
      'Работала над продуктом с аудиторией 200+ млн зарегистрированных пользователей.',
      'Спроектировала и реализовала портал игрового проекта с нуля до MVP.',
    ],
  },
];

const reviews = [
  {
    initials: 'КК',
    author: 'Кирилл Карелин',
    role: 'Продуктовый маркетолог · Команда продуктового маркетинга',
    relation: 'Заказчик',
    text: [
      'Катя всегда своевременно и качественно запускала необходимые коммуникации на Главной Практикума и Главной Практикума PRO. Она внимательно относилась к деталям и проактивно замечала проблемы: например, обнаружила некорректно подготовленную графику для «Чёрной пятницы», благодаря чему ошибку исправили не только на Главной PRO, но и на продуктовых страницах курсов.',
      'Катя быстро подключалась к срочным изменениям и находила рабочие решения. В середине «Чёрной пятницы» она помогла обновить коммуникации и реализовала закрепление акционной растяжки при прокрутке страницы. План по подпискам был выполнен на 100%, по оплатам — на 97%.',
      'Отдельно отмечу вклад Кати в разработку нового шаблона продуктовых лендингов PRO. Она сверстала первые версии страниц для четырёх курсов, а многие реализованные ею блоки вошли в итоговый шаблон. Новые лендинги показали статистически значимый рост конверсии в подписку на 24,17% и были полностью выведены в релиз.',
      'Катя ответственная и внимательная коллега. Она соблюдает сроки, задаёт правильные вопросы и конструктивно взаимодействует с командой. На неё всегда можно рассчитывать как в плановой работе, так и в ситуациях, когда нужно быстро подключиться и качественно решить задачу.',
    ],
  },
  {
    initials: 'АП',
    author: 'Андрей Питушкин',
    role: 'Руководитель департамента операционной эффективности · Яндекс Практикум',
    relation: 'Заказчик',
    text: [
      'Качественная работа в короткие сроки, оперативная реакция на правки и меняющиеся вводные, поиск оптимального технического решения для реализации задуманных механик.',
    ],
  },
  {
    initials: 'ВН',
    author: 'Варвара Носуля',
    role: 'Продуктовый маркетолог · Яндекс Практикум',
    relation: 'Заказчик',
    text: [
      'Катя все задачи выполняет в срок и качественно. Работа чёткая, Катя всегда готова разобраться в ситуации, даже если она нестандартная и требует новых решений. Таких задач было много по моему стриму работы, потому что это другая география и другие сайты в отличие от РФ.',
      'Катя проявляла инициативу, находила коллег, которые разбираются в теме, понимала, как применить решение для моего стрима, и реализовывала задачи. А ещё с ней в целом очень приятно коммуницировать. Катя слышит, готова обсуждать варианты и умеет обосновать свою позицию.',
    ],
  },
  {
    initials: 'ВЖ',
    author: 'Валентина Жильская',
    role: 'Операционный менеджер · Департамент юридического и B2G-сопровождения',
    relation: 'Коллега',
    text: [
      'Мы плотно работали с Екатериной над запуском и развитием проекта Яндекс Практикум в Казахстане и СНГ. За время нашей совместной работы Катя проявила себя как исключительно грамотный и высококвалифицированный специалист.',
      'Благодаря её профессионализму и вовлечённости команда успешно и точно в срок запускала образовательные курсы. Катя обладает сильным навыком координации: она умеет так выстроить процессы и направить действия команды, что любой, даже самый сложный вопрос решался в кратчайшие сроки.',
      'Отдельно хочу отметить её софт-скиллы. Катя — проактивный командный игрок. Она всегда максимально оперативно реагировала на запросы, приходила на помощь коллегам и без раздумий подхватывала задачи, которые выходили за рамки её прямых обязанностей, если того требовали интересы проекта. И всё это — с неизменным позитивом и конструктивным настроем.',
      'Я искренне рекомендую Екатерину для работы в любых амбициозных проектах. Она станет усилением для любой команды.',
    ],
  },
  {
    initials: 'ДВ',
    author: 'Даня Видмич',
    role: 'Арт-директор коммуникаций · Коммуникационный дизайн',
    relation: 'Коллега',
    text: [
      'Было ценно, что Катя понимает задачу с полуслова и включается в вопросы конечного дизайна так же, как и дизайнеры. Приятна в работе, готова помочь и услышать.',
      'Высокий уровень разработки и вёрстки, внимание к деталям и желание довести всё до результата. В фокусе держит задачи и ключевые метрики на проектах.',
    ],
  },
];

const courses = [
  { year: '2025', provider: 'Яндекс Практикум', title: 'Frontend-разработчик' },
  { year: '2022', provider: 'HTML Academy', title: 'HTML & CSS. Professional Website Coding' },
  { year: '2022', provider: 'HTML Academy', title: 'Email Coding' },
  { year: '2017', provider: 'St. Petersburg TV School', title: 'Web Design' },
  {
    year: null,
    provider: 'Высшее образование',
    title: 'Тюменский государственный нефтегазовый университет',
    detail: 'Кафедра социальных технологий',
  },
];

const projects = [
  {
    title: 'Конструктор домашнего меню «Оливье»',
    href: 'https://github.com/Kozina-Kate/olivier-menu',
    description: 'Конструктор домашнего меню с\u00A0двумя сценариями: выбираем блюда и\u00A0формируем список покупок исходя из\u00A0количества персон, либо подбираем блюда из\u00A0продуктов, которые уже есть дома. Единая база рецептов с\u00A0пошаговыми инструкциями для\u00A0обоих сценариев. Веб-интерфейс собран на\u00A0React, TypeScript и\u00A0Vite, API и\u00A0админка — на\u00A0Django REST Framework, данные хранятся в\u00A0PostgreSQL.',
  },
  {
    title: 'Обучающий курс по\u00A0алгоритмам Algo\u00A0Spellbook',
    href: 'https://github.com/Kozina-Kate/algo-spellbook',
    description: 'Пошаговый курс по\u00A0алгоритмам и\u00A0структурам данных на\u00A0JavaScript с\u00A0двумя маршрутами обучения, 18 тематическими главами и\u00A0быстрым справочником по\u00A0языку. В\u00A0проекте есть полнотекстовый поиск, адаптивная вёрстка и\u00A0офлайн-режим PWA; сайт собран на\u00A0Astro и\u00A0Starlight и\u00A0публикуется через\u00A0GitHub Pages.',
  },
  {
    title: 'Этот сайт-резюме',
    href: 'https://github.com/Kozina-Kate/resume-website',
    description: 'Адаптивное одностраничное резюме с\u00A0навыками, опытом, пет-проектами, рекомендациями, образованием и\u00A0контактами. Интерфейс разработан на\u00A0React и\u00A0TypeScript с\u00A0использованием Vinext и\u00A0Tailwind CSS, а\u00A0версия для\u00A0GitHub Pages собирается как\u00A0статический сайт.',
  },
  {
    title: 'Обёртка для интернет-маркетингового сервиса Keitaro',
    href: 'https://github.com/Kozina-Kate/keitaro-campaign-manager',
    description: 'Веб-приложение для\u00A0создания кампаний и\u00A0управления офферами в\u00A0Keitaro (по\u00A0ссылке лежит демо-профиль с\u00A0базой данных SQLite, для\u00A0продового профиля используется PostgreSQL). ',
  }
];

function SectionHeading({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <div className="section-heading">
      <p className="section-number">{number}</p>
      <h2>{title}</h2>
      <p className="section-lead">{text}</p>
    </div>
  );
}

export default function Home() {
  return (
    <NonBreakingText>
    <main>
      <SiteHeader />

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Открыта к интересным проектам</p>
          <h1>Екатерина<br />Козина<span>.</span></h1>
          <p className="hero-role">Frontend Developer · Product Engineer</p>
          <div className="hero-summary">
            <ul>
            <li>· 5+ лет опыта в Яндексе и Wargaming</li>
            <li>· Специализируюсь на JavaScript, TypeScript, Vue 3, React</li>
            <li>· Cайты разной сложности, SPA, вспомогательные сервисы, автоматизация процессов.</li>
            <li>· 350+ страниц в проде</li>
            <li>· Применяю AI для ускорения работы на всех этапах.</li>
            </ul>
          </div>

          <div className="hero-actions">
            <ContactMenu placement="hero" />

            <div className="social-links" aria-label="Социальные сети">
              <a href="https://vk.ru/kozina_ka" target="_blank" rel="noreferrer" aria-label="Профиль Екатерины ВКонтакте">VK</a>
              <a href="https://www.linkedin.com/in/ekaterina-kozina-97a26a205/" target="_blank" rel="noreferrer" aria-label="Профиль Екатерины в LinkedIn">in</a>
              <a href="https://github.com/Kozina-Kate" target="_blank" rel="noreferrer" aria-label="Профиль Екатерины на GitHub">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d="M12 1C5.923 1 1 5.923 1 12c0 4.867 3.149 8.979 7.521 10.436.55.096.756-.233.756-.522 0-.262-.013-1.128-.013-2.049-2.764.509-3.479-.674-3.699-1.292-.124-.317-.66-1.293-1.128-1.554-.385-.206-.935-.715-.014-.729.866-.014 1.485.797 1.691 1.128.99 1.663 2.571 1.196 3.204.907.096-.715.385-1.196.701-1.471-2.448-.275-5.005-1.224-5.005-5.432 0-1.196.426-2.186 1.128-2.956-.111-.275-.496-1.402.11-2.915 0 0 .921-.288 3.024 1.128a10.2 10.2 0 0 1 2.75-.371c.935 0 1.87.123 2.75.371 2.104-1.43 3.025-1.128 3.025-1.128.605 1.526.22 2.64.11 2.915.701.77 1.127 1.747 1.127 2.956 0 4.221-2.571 5.157-5.019 5.432.399.344.743 1.004.743 2.035 0 1.471-.014 2.654-.014 3.025 0 .289.206.632.756.522C19.851 20.979 23 16.854 23 12c0-6.077-4.922-11-11-11Z" />
                </svg>
              </a>
            </div>
          </div>

          <a className="scroll-cue" href="#skills">Смотреть резюме <ArrowDownRight /></a>
        </div>

        <div className="portrait-wrap">
          <div className="portrait-grid" aria-hidden="true" />
          <div className="portrait-placeholder portrait-photo">
            <img
              src="images/ekaterina-kozina-portrait-purple.jpg"
              alt="Портрет Екатерины Козиной"
            />
          </div>
          <p className="portrait-note">Санкт-Петербург · готова к удалённой работе</p>
        </div>
      </section>

      <section className="content-section skills-section" id="skills">
        <SectionHeading
          number="01 / Стек"
          title="Мои навыки"
          text="Ключевые технологии, процессы и инструменты."
        />
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article className={`skill-card skill-card-${(index % 4) + 1}`} key={skill.group}>
              <div className="skill-topline"><span>{skill.group}</span><span>0{index + 1}</span></div>
              <h3>{skill.title}</h3>
              <ul className="skill-tools" aria-label={`Инструменты: ${skill.title}`}>
                {skill.tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="experience-inner">
          <SectionHeading
            number="02 / Опыт"
            title="Где я работала"
            text="5+ лет в разработке, автоматизации процессов и техническом менеджменте."
          />
          <div className="jobs-list">
            {jobs.map((job, index) => (
              <article className="job" key={`${job.company}-${index}`}>
                <div className="job-meta">
                  <span>{job.period}</span>
                  <strong>{job.duration}</strong>
                </div>
                <div className="job-main">
                  <p className="job-company">{job.company}</p>
                  <h3>{job.role}</h3>
                  {job.intro && <p className="job-intro">{job.intro}</p>}
                  <div className="job-sections">
                    {job.sections.map((section) => (
                      <section className="job-section" key={section.title}>
                        <div className="job-section-heading">
                          <h4>{section.title}</h4>
                          {'note' in section && section.note && <p>{section.note}</p>}
                        </div>
                        <ul>{section.duties.map((duty, dutyIndex) => <li key={`${section.title}-${dutyIndex}`}><span>{duty}</span></li>)}</ul>
                      </section>
                    ))}
                  </div>
                </div>
                <div className="job-highlights">
                  {job.highlights.map((highlight) => (
                    <div className="achievement" key={highlight}>
                      <Sparkles />
                      <p><span>Ключевой результат</span>{highlight}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section projects-section" id="projects">
        <SectionHeading
          number="03 / Пет-проекты"
          title={'Личные проекты на\u00A0GitHub'}
          text={'Здесь я\u00A0отвечаю за\u00A0идеи, интерфейс, техническую реализацию\u00A0— в\u00A0общем, за\u00A0всё.'}
        />
        <div className="projects-list">
          {projects.map((project) => (
            <a
              className="project"
              href={project.href}
              target="_blank"
              rel="noreferrer"
              key={project.href}
              aria-label={`${project.title} — открыть репозиторий на GitHub`}
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      <section className="content-section recommendations-section" id="recommendations">
        <SectionHeading
          number="04 / Рекомендации"
          title="Что говорят коллеги"
          text="Отзывы коллег и заказчиков, с которыми вместе запускали продукты, кампании и новые направления."
        />
        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <article className={`testimonial-card${index === 0 ? ' testimonial-card-featured' : ''}`} key={review.author}>
              <div className="testimonial-topline">
                <Quote aria-hidden="true" />
                <span>{review.relation}</span>
              </div>
              <div className="testimonial-copy">
                {review.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <div className="testimonial-author">
                <span className="testimonial-avatar">{review.initials}</span>
                <span>
                  <strong>{review.author}</strong>
                  <small>{review.role}</small>
                </span>
              </div>
            </article>
          ))}
        </div>
        <p className="reviews-disclaimer">
          Контакты авторов отзывов не публикуются. Готова предоставить их по запросу для подтверждения подлинности рекомендаций и получения дополнительного фидбека обо мне.
        </p>
      </section>

      <section className="education-section" id="education">
        <div className="education-inner">
          <SectionHeading
            number="05 / Образование"
            title="Продолжаю развиваться"
            text="Я люблю учиться и периодически прохожу курсы, чтобы актуализировать и систематизировать знания. Если подходящего курса нет, создаю собственный (см. мои пет-проекты)."
          />
          <div className="courses-list">
            {courses.map((course, index) => (
              <article className={`course${course.year ? '' : ' course-degree'}`} key={`${course.title}-${index}`}>
                {course.year && <span className="course-year">{course.year}</span>}
                <div>
                  <p>{course.provider}</p>
                  <h3>{course.title}</h3>
                  {'detail' in course && course.detail && <span className="course-detail">{course.detail}</span>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <p>Есть задача, которую<br />стоит обсудить?</p>
          <ContactMenu placement="footer" />
        </div>
        <div className="footer-bottom">
          <span>© 2026 Екатерина Козина</span>
          <span><Quote /> Сайт собран с помощью собственных навыков и ИИ-инструментов</span>
          <a href="#top">Наверх ↑</a>
        </div>
      </footer>
    </main>
    </NonBreakingText>
  );
}
