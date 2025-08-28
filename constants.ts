import React from 'react';
import type { Prophet } from './types';

// FIX: Switched from JSX to React.createElement to avoid JSX parsing issues in a .ts file.
const BookIcon = ({ className }: { className?: string }): JSX.Element => (
  React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className, viewBox: "0 0 24 24", fill: "currentColor" },
    React.createElement('path', { d: "M2 3.5A1.5 1.5 0 0 1 3.5 2h1.148a1.5 1.5 0 0 1 1.465.97L8.1 6H15.5A1.5 1.5 0 0 1 17 7.5V20.5a1.5 1.5 0 0 1-1.5 1.5H3.5A1.5 1.5 0 0 1 2 20.5v-17Z" }),
    React.createElement('path', { d: "M19.5 2h-1.148a1.5 1.5 0 0 0-1.465.97L15.9 6H8.5A1.5 1.5 0 0 0 7 7.5V20.5a1.5 1.5 0 0 0 1.5 1.5h7.5a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 19.5 2Z" })
  )
);

// FIX: Switched from JSX to React.createElement to avoid JSX parsing issues in a .ts file.
const MoonIcon = ({ className }: { className?: string }): JSX.Element => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className, viewBox: "0 0 24 24", fill: "currentColor"},
      React.createElement('path', { d: "M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.106a.75.75 0 0 1 0 1.06l-1.591 1.59a.75.75 0 1 1-1.06-1.06l1.59-1.59a.75.75 0 0 1 1.061 0ZM21.75 12a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5h2.25a.75.75 0 0 1 .75.75ZM17.803 17.803a.75.75 0 0 1-1.06 0l-1.59-1.591a.75.75 0 1 1 1.06-1.06l1.59 1.59a.75.75 0 0 1 0 1.061ZM12 21a.75.75 0 0 1-.75-.75v-2.25a.75.75 0 0 1 1.5 0v2.25A.75.75 0 0 1 12 21ZM5.197 17.803a.75.75 0 0 1 0-1.06l1.59-1.59a.75.75 0 1 1 1.06 1.06l-1.59 1.591a.75.75 0 0 1-1.06 0ZM3 12a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12ZM6.106 5.197a.75.75 0 0 1 1.06 0l1.59 1.591a.75.75 0 1 1-1.06 1.06l-1.59-1.59a.75.75 0 0 1 0-1.061Z" })
    )
);

// FIX: Switched from JSX to React.createElement to avoid JSX parsing issues in a .ts file.
const BoatIcon = ({ className }: { className?: string }): JSX.Element => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className, viewBox: "0 0 24 24", fill: "currentColor"},
      React.createElement('path', { d: "M2 13.513c0-1.933 1.567-3.5 3.5-3.5h13c1.933 0 3.5 1.567 3.5 3.5V18a.5.5 0 0 1-.5.5H2.5a.5.5 0 0 1-.5-.5v-4.487ZM12 3a.5.5 0 0 1 .5.5v3.504a3.498 3.498 0 0 1-2.996 3.496H3.5a.5.5 0 0 0 0 1h5.504a4.5 4.5 0 0 0 4.496-4.496V3.5a.5.5 0 0 1 .5-.5Z" })
    )
);

// FIX: Switched from JSX to React.createElement to avoid JSX parsing issues in a .ts file.
const StaffIcon = ({ className }: { className?: string }): JSX.Element => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className, viewBox: "0 0 24 24", fill: "currentColor"},
      React.createElement('path', { fillRule: "evenodd", d: "M3.75 2.25a.75.75 0 0 1 .75-.75h.75c.414 0 .75.336.75.75v18a.75.75 0 0 1-.75.75h-.75a.75.75 0 0 1-.75-.75V2.25ZM19.5 21a.75.75 0 0 0 .75-.75V6.31l-5.47 5.47a.75.75 0 0 1-1.06-1.06L19.19 5.25H12.75a.75.75 0 0 0 0 1.5h4.19l-5.22 5.22a.75.75 0 0 0 1.06 1.06l5.22-5.22v12.69a.75.75 0 0 0 .75.75Z", clipRule: "evenodd" })
    )
);

// FIX: Switched from JSX to React.createElement to avoid JSX parsing issues in a .ts file.
const StarIcon = ({ className }: { className?: string }): JSX.Element => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className, viewBox: "0 0 24 24", fill: "currentColor"},
      React.createElement('path', { fillRule: "evenodd", d: "M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.007z", clipRule: "evenodd" })
    )
);

// FIX: Switched from JSX to React.createElement to avoid JSX parsing issues in a .ts file.
const KeyIcon = ({ className }: { className?: string }): JSX.Element => (
    React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className, viewBox: "0 0 24 24", fill: "currentColor"},
      React.createElement('path', { fillRule: "evenodd", d: "M15.75 1.5a6.75 6.75 0 0 0-6.651 7.906c.067.39-.032.79-.235 1.125a3 3 0 0 0-2.94 2.572c-.128.53-.292 1.052-.478 1.572a.75.75 0 0 0 .713.932l.483-.075a.75.75 0 0 0 .61-.637c.073-.35.164-.7.27-1.042a4.5 4.5 0 0 1 8.822-1.066c.028.132.05.267.067.402a6.75 6.75 0 0 0 6.651-7.906A6.75 6.75 0 0 0 15.75 1.5zm0 3a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5z", clipRule: "evenodd" })
    )
);

// FIX: Updated prophet definitions to reference icon components directly, removing inline JSX.
export const PROPHETS: Prophet[] = [
  { id: 'adam', name: 'Ādam', description: 'The first man and prophet.', color: 'bg-green-200 text-green-800', icon: BookIcon },
  { id: 'idris', name: 'Idrīs', description: 'A prophet known for his wisdom.', color: 'bg-indigo-200 text-indigo-800', icon: StarIcon },
  { id: 'nuh', name: 'Nūḥ', description: 'The prophet who built the ark.', color: 'bg-blue-200 text-blue-800', icon: BoatIcon },
  { id: 'hud', name: 'Hūd', description: "Sent to the people of 'Aad.", color: 'bg-cyan-200 text-cyan-800', icon: BookIcon },
  { id: 'salih', name: 'Ṣāliḥ', description: 'Sent to the people of Thamud.', color: 'bg-lime-200 text-lime-800', icon: MoonIcon },
  { id: 'ibrahim', name: 'Ibrāhīm', description: 'The friend of Allah.', color: 'bg-yellow-200 text-yellow-800', icon: StarIcon },
  { id: 'lut', name: 'Lūṭ', description: 'Preached against wickedness.', color: 'bg-orange-200 text-orange-800', icon: BookIcon },
  { id: 'ismail', name: 'Ismāʿīl', description: 'Helped build the Kaaba.', color: 'bg-red-200 text-red-800', icon: KeyIcon },
  { id: 'ishaq', name: 'Isḥāq', description: 'A son of Ibrahim.', color: 'bg-purple-200 text-purple-800', icon: KeyIcon },
  { id: 'yaqub', name: 'Yaʿqūb', description: 'Grandson of Ibrahim.', color: 'bg-pink-200 text-pink-800', icon: StaffIcon },
  { id: 'yusuf', name: 'Yūsuf', description: 'The prophet of dreams.', color: 'bg-green-200 text-green-800', icon: BookIcon },
  { id: 'shuayb', name: 'Shuʿayb', description: 'The prophet of Midian.', color: 'bg-blue-200 text-blue-800', icon: StaffIcon },
  { id: 'ayyub', name: 'Ayyūb', description: 'Known for his great patience.', color: 'bg-yellow-200 text-yellow-800', icon: MoonIcon },
  { id: 'dhul-kifl', name: 'Dhū al-Kifl', description: 'Praised for his steadfastness.', color: 'bg-indigo-200 text-indigo-800', icon: BookIcon },
  { id: 'musa', name: 'Mūsā', description: 'The prophet who spoke to Allah.', color: 'bg-red-200 text-red-800', icon: StaffIcon },
  { id: 'harun', name: 'Hārūn', description: 'Brother of Prophet Musa.', color: 'bg-purple-200 text-purple-800', icon: StaffIcon },
  { id: 'dawud', name: 'Dāwūd', description: 'A king given the Zabur.', color: 'bg-cyan-200 text-cyan-800', icon: StarIcon },
  { id: 'sulayman', name: 'Sulaymān', description: 'A wise king and prophet.', color: 'bg-lime-200 text-lime-800', icon: KeyIcon },
  { id: 'ilyas', name: 'Ilyās', description: 'Called his people to worship Allah.', color: 'bg-orange-200 text-orange-800', icon: BookIcon },
  { id: 'al-yasa', name: 'Al-Yasaʿ', description: 'A prophet who followed Ilyas.', color: 'bg-pink-200 text-pink-800', icon: StaffIcon },
  { id: 'yunus', name: 'Yūnus', description: 'Swallowed by a great fish.', color: 'bg-blue-200 text-blue-800', icon: BoatIcon },
  { id: 'zakariyya', name: 'Zakariyyā', description: 'Guardian of Maryam.', color: 'bg-green-200 text-green-800', icon: BookIcon },
  { id: 'yahya', name: 'Yaḥyā', description: 'A righteous prophet.', color: 'bg-indigo-200 text-indigo-800', icon: KeyIcon },
  { id: 'isa', name: 'ʿĪsā', description: 'A prophet who performed miracles.', color: 'bg-yellow-200 text-yellow-800', icon: StarIcon },
  { id: 'muhammad', name: 'Muḥammad ﷺ', description: 'The final prophet.', color: 'bg-teal-200 text-teal-800', icon: MoonIcon },
];
