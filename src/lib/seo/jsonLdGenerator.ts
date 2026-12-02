export function generateCourseJsonLd(course: {
  title: string;
  description: string;
  slug: string;
  category: string;
  durationHours: number;
  level: string;
}) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://edunexus.kunnalcodes.com';

  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    provider: {
      '@type': 'Organization',
      name: 'Edu Nexus Education',
      sameAs: baseUrl,
    },
    educationalLevel: course.level,
    category: course.category,
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: `PT${course.durationHours}H`,
    },
    url: `${baseUrl}/courses/${course.slug}`,
  };
}

export function generateWorkshopJsonLd(workshop: {
  title: string;
  description: string;
  date: string;
  instructorName: string;
  category: string;
}) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://edunexus.kunnalcodes.com';

  return {
    '@context': 'https://schema.org',
    '@type': 'EducationEvent',
    name: workshop.title,
    description: workshop.description,
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    startDate: new Date(workshop.date).toISOString(),
    organizer: {
      '@type': 'Organization',
      name: 'Edu Nexus Education',
      url: baseUrl,
    },
    performer: {
      '@type': 'Person',
      name: workshop.instructorName,
    },
  };
}

export function generateOrganizationJsonLd() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://edunexus.kunnalcodes.com';

  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Edu Nexus Education',
    url: baseUrl,
    logo: `${baseUrl}/edunexus-logo.png`,
    sameAs: [
      'https://github.com/Kunnalcodes/Edunexus',
      'https://linkedin.com',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-7347398956',
      contactType: 'admissions',
      email: 'code.kunal19@gmail.com',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi', 'Punjabi'],
    },
  };
}
