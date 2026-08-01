import type { IconType } from 'react-icons'
import { DiJava, DiNodejs, DiMsqlServer } from 'react-icons/di'
import {
  SiRedis,
  SiPostgresql,
  SiTerraform,
  SiAnsible,
  SiConsul,
  SiApacheairflow,
  SiApachehadoop,
  SiDocker,
  SiApachekafka,
  SiApachespark,
  SiSpring,
  SiPostman,
  SiIntellijidea,
  SiMacos,
} from 'react-icons/si'
import { TbBrandGolang, TbBrandAws, TbBrandAzure, TbBrandVscode } from 'react-icons/tb'

export interface StackIcon {
  label: string
  Icon: IconType
}

export const techStack: StackIcon[] = [
  { label: 'Java', Icon: DiJava },
  { label: 'Go', Icon: TbBrandGolang },
  { label: 'Node.js', Icon: DiNodejs },
  { label: 'Redis', Icon: SiRedis },
  { label: 'PostgreSQL', Icon: SiPostgresql },
  { label: 'SQL Server', Icon: DiMsqlServer },
  { label: 'Terraform', Icon: SiTerraform },
  { label: 'Ansible', Icon: SiAnsible },
  { label: 'Consul', Icon: SiConsul },
  { label: 'Airflow', Icon: SiApacheairflow },
  { label: 'Hadoop', Icon: SiApachehadoop },
  { label: 'AWS', Icon: TbBrandAws },
  { label: 'Azure', Icon: TbBrandAzure },
  { label: 'Docker', Icon: SiDocker },
  { label: 'Kafka', Icon: SiApachekafka },
  { label: 'Spark', Icon: SiApachespark },
  { label: 'Spring', Icon: SiSpring },
]

export const toolStack: StackIcon[] = [
  { label: 'macOS', Icon: SiMacos },
  { label: 'VS Code', Icon: TbBrandVscode },
  { label: 'Postman', Icon: SiPostman },
  { label: 'IntelliJ IDEA', Icon: SiIntellijidea },
]
