import finalExam from "@/assets/portfolio/Finals/Laboratory/Final_Exam.jpg.asset.json";
import finalHashCracking from "@/assets/portfolio/Finals/Laboratory/FQ1_Hash_Cracking.jpg.asset.json";
import finalAndroidSecurity from "@/assets/portfolio/Finals/Laboratory/FQ2_Android_Device_Hacking.jpg.asset.json";
import finalPhishing from "@/assets/portfolio/Finals/Laboratory/FQ3_Sending_Phishing_Link.jpg.asset.json";
import finalLecture1 from "@/assets/portfolio/Finals/Lecture/FQ1_Lecture.jpg.asset.json";
import finalLecture2 from "@/assets/portfolio/Finals/Lecture/FQ2_Lecture.jpg.asset.json";
import finalLecture3 from "@/assets/portfolio/Finals/Lecture/FQ3_Lecture.jpg.asset.json";
import finalLecture4 from "@/assets/portfolio/Finals/Lecture/FQ4_Lecture.jpg.asset.json";
import midtermStartingPoint from "@/assets/portfolio/Midterms/Laboratory/ME_Starting_Point_HTB_CompTIA_Acronyms.jpg.asset.json";
import midtermNetworkEnumeration from "@/assets/portfolio/Midterms/Laboratory/MQ1_Network_Enumeration.jpg.asset.json";
import midtermSqlInjection from "@/assets/portfolio/Midterms/Laboratory/MQ2_SQL_Injection_Xerosploit.jpg.asset.json";
import midtermQuiz from "@/assets/portfolio/Midterms/Laboratory/MQ3_Quiz.jpg.asset.json";
import midtermLecture1 from "@/assets/portfolio/Midterms/Lecture/MQ1_Lecture.jpg.asset.json";
import midtermLecture2 from "@/assets/portfolio/Midterms/Lecture/MQ2_Lecture.jpg.asset.json";
import midtermLecture3 from "@/assets/portfolio/Midterms/Lecture/MQ3_Lecture.jpg.asset.json";
import midtermLecture4 from "@/assets/portfolio/Midterms/Lecture/MQ4_Lecture.jpg.asset.json";

export type AcademicPeriod = "Midterms" | "Finals";
export type DocumentCategory = "Laboratory" | "Lecture";
export type PortfolioDocument = {
  id: string;
  filename: string;
  title?: string;
  period: AcademicPeriod;
  category: DocumentCategory;
  url: string;
  mediaType: "image" | "pdf";
  description: string;
  temporary: boolean;
};

export const portfolioProfile = {
  displayName: "Your Name",
  monogram: "YN",
};

export const basePortfolioDocuments: PortfolioDocument[] = [
  {
    id: "midterms-lab-mq2-sql-injection",
    filename: "MQ2_SQL_Injection_Xerosploit.jpg",
    period: "Midterms",
    category: "Laboratory",
    url: midtermSqlInjection.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "midterms-lab-mq1-network-enumeration",
    filename: "MQ1_Network_Enumeration.jpg",
    period: "Midterms",
    category: "Laboratory",
    url: midtermNetworkEnumeration.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "midterms-lab-mq3-quiz",
    filename: "MQ3_Quiz.jpg",
    period: "Midterms",
    category: "Laboratory",
    url: midtermQuiz.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "midterms-lab-starting-point",
    filename: "ME_Starting_Point_HTB_CompTIA_Acronyms.jpg",
    period: "Midterms",
    category: "Laboratory",
    url: midtermStartingPoint.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "midterms-lecture-mq3",
    filename: "MQ3_Lecture.jpg",
    period: "Midterms",
    category: "Lecture",
    url: midtermLecture3.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "midterms-lecture-mq4",
    filename: "MQ4_Lecture.jpg",
    period: "Midterms",
    category: "Lecture",
    url: midtermLecture4.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "midterms-lecture-mq2",
    filename: "MQ2_Lecture.jpg",
    period: "Midterms",
    category: "Lecture",
    url: midtermLecture2.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "midterms-lecture-mq1",
    filename: "MQ1_Lecture.jpg",
    period: "Midterms",
    category: "Lecture",
    url: midtermLecture1.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "finals-lab-fq3-phishing",
    filename: "FQ3_Sending_Phishing_Link.jpg",
    period: "Finals",
    category: "Laboratory",
    url: finalPhishing.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "finals-lab-final-exam",
    filename: "Final_Exam.jpg",
    period: "Finals",
    category: "Laboratory",
    url: finalExam.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "finals-lab-fq1-hash-cracking",
    filename: "FQ1_Hash_Cracking.jpg",
    period: "Finals",
    category: "Laboratory",
    url: finalHashCracking.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "finals-lab-fq2-android-security",
    filename: "FQ2_Android_Device_Hacking.jpg",
    period: "Finals",
    category: "Laboratory",
    url: finalAndroidSecurity.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "finals-lecture-fq4",
    filename: "FQ4_Lecture.jpg",
    period: "Finals",
    category: "Lecture",
    url: finalLecture4.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "finals-lecture-fq1",
    filename: "FQ1_Lecture.jpg",
    period: "Finals",
    category: "Lecture",
    url: finalLecture1.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "finals-lecture-fq2",
    filename: "FQ2_Lecture.jpg",
    period: "Finals",
    category: "Lecture",
    url: finalLecture2.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
  {
    id: "finals-lecture-fq3",
    filename: "FQ3_Lecture.jpg",
    period: "Finals",
    category: "Lecture",
    url: finalLecture3.url,
    mediaType: "image",
    description: "",
    temporary: false,
  },
];