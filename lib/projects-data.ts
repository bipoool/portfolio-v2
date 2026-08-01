export interface Project {
  title: string
  description: string
  image: string
  isOs: boolean
  ghLink: string
  demoLink?: string
}

export const projects: Project[] = [
  {
    title: 'Clouding - Infra Manager',
    description:
      'The developer-first infrastructure management platform. Build, configure, and deploy your infrastructure with visual drag-and-drop simplicity.',
    image: '/images/projects/clouding.png',
    isOs: false,
    ghLink: 'https://github.com/bipoool/clouding',
    demoLink: 'https://clouding.co.in/',
  },
  {
    title: 'DiceDb Java SDK',
    description:
      'Developed a Java SDK for DiceDB with full command support and reactivity. Implemented TCP-level connection pooling to optimize performance and resource management.',
    image: '/images/projects/dicedbJava.png',
    isOs: false,
    ghLink: 'https://github.com/bipoool/dicedb-java',
    demoLink: 'https://github.com/bipoool/dicedb-java',
  },
  {
    title: 'Link Shortener',
    description:
      'Shorten your URLs easily using our simple API powered by GOLANG, PostgreSQL & DiceDB (for caching) with a ready to deploy docker file.',
    image: '/images/projects/linkShortener.png',
    isOs: false,
    ghLink: 'https://github.com/bipoool/LinkShortener',
    demoLink: 'https://shtln.xyz/shortener/',
  },
  {
    title: 'Rasberry PI - WebServer',
    description:
      'Built my own web-server using raspberry-pi 4. This server hosts several websites and I also use it for testing and learning new tech.',
    image: '/images/projects/raspberryPi.png',
    isOs: false,
    ghLink: 'https://vipulgupta.me',
    demoLink: 'https://vipulgupta.me',
  },
  {
    title: 'OS contribution - DiceDB',
    description: 'Multiple contributions in DiceDB. Resolved many bugs and implemented features.',
    image: '/images/projects/dicedb.png',
    isOs: true,
    ghLink: 'https://github.com/DiceDB/dice/issues/1493',
    demoLink:
      'https://github.com/DiceDB/dice/pulls?q=is%3Apr+author%3Abipoool+is%3Aclosed',
  },
  {
    title: 'Quadcopter',
    description:
      'Built a quadcopter in my 3rd year which has a range of 1Km, can go as high as a 10 story building and has a battery life of 22 minutes.',
    image: '/images/projects/quadcopter.png',
    isOs: false,
    ghLink: 'https://github.com/bipoool/quadcopter1.0.0.git',
    demoLink:
      'https://drive.google.com/file/d/1ro3s9K3FE_06pj4RMbLBx9zRFsRnqhwj/view?usp=sharing',
  },
  {
    title: 'OS contribution - 1',
    description:
      'Contributed in Spring-data couchbase. Made the bean propagation more efficient and removed unnecessary constructor calls.',
    image: '/images/projects/github.png',
    isOs: true,
    ghLink: 'https://github.com/spring-projects/spring-data-couchbase/issues/1850',
    demoLink: 'https://github.com/spring-projects/spring-data-couchbase/pull/1885',
  },
  {
    title: 'OS contribution - 2',
    description: "Contributed in Spring-data couchbase. Fixed a bug which was introduced in v5.",
    image: '/images/projects/bugfix.png',
    isOs: true,
    ghLink: 'https://github.com/spring-projects/spring-data-couchbase/issues/1876',
    demoLink: 'https://github.com/spring-projects/spring-data-couchbase/pull/1886',
  },
  {
    title: 'Snake Game',
    description:
      'Just a small game I made for fun in free time. Click on Demo button to play, use W A S D keys to play.',
    image: '/images/projects/snakeGame.png',
    isOs: false,
    ghLink: 'https://github.com/bipoool/snakeGame',
    demoLink: '/snake-game',
  },
]
