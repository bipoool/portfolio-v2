export interface Book {
  title: string
  description: string
  image: string
  link: string
}

export const books: Book[] = [
  {
    title: 'Clean Code',
    description:
      "'Clean Code' by Robert C. Martin is a must-read for developers, emphasizing writing readable, maintainable, and efficient code. It covers best practices, code smells, and refactoring techniques to help engineers craft high-quality software.",
    image: '/images/books/clean-code.jpeg',
    link: 'https://www.amazon.in/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882',
  },
  {
    title: 'Designing Data-Intensive Applications',
    description:
      "'Designing Data-Intensive Applications' by Martin Kleppmann explores the principles behind scalable, reliable, and maintainable data systems. It covers databases, distributed systems, and data processing, making it essential for engineers building modern applications.",
    image: '/images/books/data-intensive-applications.jpeg',
    link: 'https://www.amazon.in/Designing-Data-Intensive-Applications-Reliable-Maintainable/dp/9352135245',
  },
  {
    title: 'Concurrency in Go',
    description:
      "'Concurrency in Go' by Katherine Cox-Buday provides a deep dive into Go's concurrency model, covering patterns, best practices, and real-world applications. It's an essential guide for developers looking to write efficient and scalable concurrent programs in Go.",
    image: '/images/books/concurrency-in-go.jpeg',
    link: 'https://www.amazon.in/Designing-Data-Intensive-Applications-Reliable-Maintainable/dp/9352135245',
  },
]
