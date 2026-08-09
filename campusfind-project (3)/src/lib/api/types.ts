/** Shared domain types mirroring the CampusFind Spring Boot models. */

export type Role = "USER" | "ADMIN";

export type User = {
  id: string;
  fullName: string;
  email: string;
  studentId?: string;
  profileImageUrl?: string;
  role: Role;
};

export type LocationCategory =
  | "ACADEMIC"
  | "HOSTEL"
  | "STUDENT"
  | "SPORTS"
  | "FOOD"
  | "LANDMARK";

export type CampusLocation = {
  id: string;
  name: string;
  category: LocationCategory;
  description: string;
  facilities: string[];
};

export type ItemStatus = "LOST" | "FOUND" | "CLAIMED" | "RESOLVED";

export type LostFoundItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl?: string;
  location: string;
  date: string;
  status: ItemStatus;
  reporter: string;
};

export type CampusEvent = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  organizer: string;
  category: string;
  imageUrl?: string;
};

export type PostCategory = "GENERAL" | "LOST_FOUND" | "EVENT" | "HELP" | "ANNOUNCEMENT";

export type CommunityPost = {
  id: string;
  author: string;
  title: string;
  content: string;
  category: PostCategory;
  createdAt: string;
  comments: number;
  likes: number;
};

export type AppNotification = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  type: "COMMENT" | "MATCH" | "EVENT" | "ANNOUNCEMENT" | "ITEM";
};
