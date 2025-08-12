// 'use client';
// import React from 'react';

// const SHELL_URL = process.env.NEXT_PUBLIC_SHELL_URL || 'http://localhost:3000';

// export default function ShellLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <div style={{ display: 'flex' }}>
//       <aside style={{ width: '200px', background: '#f0f0f0', padding: '1rem' }}>
//         <h3>Shell Menu</h3>
//         <ul>
//           <li>
//             <a href={`${SHELL_URL}/account`}>Account Mana</a>
//           </li>
//           <li>
//             <a href={`${SHELL_URL}/tech`}>Tech </a>
//           </li>
//         </ul>
//       </aside>
//       <main style={{ flex: 1, padding: '1rem' }}>{children}</main>
//     </div>
//   );
// }

export { default as Shell } from "./src/app/components/Shell";
