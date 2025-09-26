import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const imageMap = new Map<string, ImagePlaceholder>(PlaceHolderImages.map(img => [img.id, img]));

export const userProfile = {
  name: 'Jane Doe',
  avatarUrl: imageMap.get('user-avatar-1')?.imageUrl || '',
  avatarHint: imageMap.get('user-avatar-1')?.imageHint,
  academicInterests: ['Computer Science', 'Artificial Intelligence', 'Data Science'],
  extracurricularInterests: ['Hiking Club', 'Chess Club', 'Coding Competitions'],
  pastEvents: ['Annual Hackathon 2023'],
  studyGroups: ['CS101 Study Group'],
  resourcesAccessed: ['Calculus II Notes'],
};

export const notifications = [
  { id: 1, text: 'Your request to join "Calculus Study Group" was approved.', time: '5m ago' },
  { id: 2, text: 'New event posted: "Spring Career Fair".', time: '1h ago' },
  { id: 3, text: 'Reminder: "Project A" deadline is tomorrow.', time: '3h ago' },
];

export const news = [
  {
    id: 1,
    title: 'New Library Wing Opens to Students',
    content: 'The new west wing of the main library is now open, featuring state-of-the-art study spaces and a new coffee shop.',
    author: 'Campus Gazette',
    date: '2024-07-20',
    imageUrl: imageMap.get('news-image-1')?.imageUrl,
    imageHint: imageMap.get('news-image-1')?.imageHint,
  },
  {
    id: 2,
    title: 'Graduation Ceremony Dates Announced',
    content: 'The 2024 graduation ceremony will be held on December 15th at the main auditorium. More details to follow.',
    author: 'University Admin',
    date: '2024-07-19',
    imageUrl: imageMap.get('news-image-2')?.imageUrl,
    imageHint: imageMap.get('news-image-2')?.imageHint,
  },
  {
    id: 3,
    title: 'Basketball Team Wins Championship',
    content: 'A stunning victory for our university basketball team in the national finals. A celebration parade is scheduled for Friday.',
    author: 'Athletics Department',
    date: '2024-07-18',
  },
];

export const events = [
  {
    id: 1,
    title: 'Annual Hackathon 2024',
    date: '2024-11-05',
    location: 'Engineering Building, Room 301',
    description: 'Join us for 24 hours of coding, innovation, and fun. Prizes for the best projects!',
    imageUrl: imageMap.get('event-banner-1')?.imageUrl,
    imageHint: imageMap.get('event-banner-1')?.imageHint,
  },
  {
    id: 2,
    title: 'Spring Career Fair',
    date: '2024-09-15',
    location: 'University Gymnasium',
    description: 'Meet with top companies from various industries. Bring your resume and dress to impress.',
    imageUrl: imageMap.get('event-banner-2')?.imageUrl,
    imageHint: imageMap.get('event-banner-2')?.imageHint,
  },
  {
    id: 3,
    title: 'Campus Music Festival',
    date: '2024-08-25',
    location: 'The Great Lawn',
    description: 'A full day of live music from student bands and local artists. Food trucks and fun activities for everyone.',
    imageUrl: imageMap.get('event-banner-3')?.imageUrl,
    imageHint: imageMap.get('event-banner-3')?.imageHint,
  },
];

export const studyGroups = [
  {
    id: 1,
    name: 'Calculus Study Group',
    course: 'MATH 201',
    members: 5,
    maxMembers: 10,
    description: 'Weekly meetings to review lecture material and solve practice problems for Calculus II.',
  },
  {
    id: 2,
    name: 'Python for Beginners',
    course: 'CS 101',
    members: 8,
    maxMembers: 8,
    description: 'A collaborative group for beginners to learn Python. We work on small projects together.',
  },
  {
    id: 3,
    name: 'Organic Chemistry Review',
    course: 'CHEM 301',
    members: 3,
    maxMembers: 5,
    description: 'Struggling with O-Chem? You\'re not alone! Join us for peer-led review sessions.',
  },
];

export const resources = [
  {
    id: 1,
    name: 'Calculus II Notes - Chapter 5',
    type: 'Notes',
    course: 'MATH 201',
    sharedBy: 'Alex Ray',
    date: '2024-07-15',
    imageUrl: imageMap.get('resource-thumb-1')?.imageUrl,
    imageHint: imageMap.get('resource-thumb-1')?.imageHint,
  },
  {
    id: 2,
    name: 'Intro to Python Textbook',
    type: 'Book',
    course: 'CS 101',
    sharedBy: 'Sarah Lee',
    date: '2024-07-12',
    imageUrl: imageMap.get('resource-thumb-2')?.imageUrl,
    imageHint: imageMap.get('resource-thumb-2')?.imageHint,
  },
];

export const users = [
  {
    id: 1,
    name: 'John Smith',
    major: 'Mechanical Engineering',
    interests: ['Robotics Club', '3D Printing'],
    avatarUrl: imageMap.get('user-avatar-2')?.imageUrl,
    avatarHint: imageMap.get('user-avatar-2')?.imageHint,
  },
  {
    id: 2,
    name: 'Alex Ray',
    major: 'Biology',
    interests: ['Pre-Med Society', 'Volleyball'],
    avatarUrl: imageMap.get('user-avatar-3')?.imageUrl,
    avatarHint: imageMap.get('user-avatar-3')?.imageHint,
  },
  {
    id: 3,
    name: 'Sarah Lee',
    major: 'English Literature',
    interests: ['Poetry Club', 'Campus Newspaper'],
    avatarUrl: imageMap.get('user-avatar-4')?.imageUrl,
    avatarHint: imageMap.get('user-avatar-4')?.imageHint,
  },
];
