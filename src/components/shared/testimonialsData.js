import Avatar1 from "@/assets/avatar_1.webp";
import Avatar2 from "@/assets/avatar_2.webp";
import Avatar3 from "@/assets/avatar_3.webp";
import Avatar4 from "@/assets/avatar_4.webp";
import Avatar5 from "@/assets/avatar_5.webp";
import Avatar6 from "@/assets/avatar_6.webp";
import Avatar7 from "@/assets/avatar_7.webp";
import Avatar8 from "@/assets/avatar_8.webp";

import { TESTIMONIAL_COPY } from "@/content/testimonials";

const AVATARS = { 1: Avatar1, 2: Avatar2, 3: Avatar3, 4: Avatar4, 5: Avatar5, 6: Avatar6, 7: Avatar7, 8: Avatar8 };

export const TESTIMONIALS = TESTIMONIAL_COPY.map((item) => ({ ...item, avatar: AVATARS[item.id] }));
