export interface Paper {
  title: string
  description: string
  link: string
}

export const papers: Paper[] = [
  {
    title: 'The Google File System',
    description:
      "'The Google File System' by Sanjay Ghemawat, Howard Gobioff, and Shun-Tak Leung introduces GFS, a scalable, distributed file system designed for large-scale data processing. It emphasizes fault tolerance, high throughput, and efficient handling of massive workloads, laying the foundation for modern big data storage systems.",
    link: 'https://drive.google.com/file/d/1OG_BfZx1qz5UAPLzXwcbxMpenG5BL0q2/view?usp=sharing',
  },
  {
    title: 'MyRocks: LSM-Tree Database Storage Engine',
    description:
      'MyRocks, a new MySQL storage engine, was built on top of RocksDB by adding relational capabilities. With MyRocks, using the RocksDB API, significant efficiency gains were achieved while still benefiting from all the MySQL features and tools.',
    link: 'https://drive.google.com/file/d/1jlBGA2hZUMgTa3mGJduswIHJ-L1wxTKX/view?usp=sharing',
  },
]
