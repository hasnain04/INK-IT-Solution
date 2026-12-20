/**
 * Figma design portfolio — sourced from the team's Google Sheet
 * (https://docs.google.com/spreadsheets/d/1P-HgEX0Nm5V1PeWIOlIG3oGQxf4KK-FBTa7WmA99qsg).
 *
 * Titles are taken from each Figma file's own name. Client usernames that
 * prefixed some file names (e.g. "moob02 ||") have been removed so client
 * accounts aren't published. To add a project, copy an entry and paste the
 * Figma share link into `url`. Each file must be shared as
 * "Anyone with the link can view" for its live preview to load.
 *
 * `image` is an AI-generated concept cover based on the project's name and
 * purpose — not a screenshot of the real file. Replace any of them with a real
 * export from Figma (Export → PNG, 4:3) for an exact match.
 */
export type FigmaProjectKind = 'Mobile app' | 'Website' | 'Web platform' | 'App & web' | 'Product design';

export interface FigmaProject {
  title: string;
  kind: FigmaProjectKind;
  url: string;
  image: string;
}

export const figmaDesigner = { name: 'Hasnain Jarir', slug: 'hasnain-jarir' };

const IMG = "/generated-images";

export const figmaProjects: FigmaProject[] = [
{ title: 'Gixy', kind: 'Product design', image: `${IMG}/84f8d260-3631-407d-8d40-787abb2827b1.jpg`, url: 'https://www.figma.com/design/rDkaNmghhN8M9y3zhGLIrO/Gixy-New?node-id=0-1&t=Mzwoubd2EAwETjW0-1' },
{ title: 'Mental Health Support App', kind: 'Mobile app', image: `${IMG}/d81512fe-d6f9-488c-af2d-c27aa174ce82.jpg`, url: 'https://www.figma.com/design/GLKsT1b9lF2U18ReLylNEg/skeltonconsulti-%7C%7C-Mental-Health-Support-App?node-id=0-1&t=kXKJLuN46kAiztM2-1' },
{ title: 'AFRIVILLA Marketplace App', kind: 'Mobile app', image: `${IMG}/70f9c78f-8edd-4251-9111-60dfe2a31e76.jpg`, url: 'https://www.figma.com/design/Gqw1x9RzxZNu1lqYIP4XR7/dedeb987-%7C%7C-AFRIVILLA-Marketplace-App?node-id=38-819&t=6u5r1xfQOvnZg71L-1' },
{ title: 'AI-Powered Immigration Case Management', kind: 'Web platform', image: `${IMG}/bc572f8f-ca3f-4ddb-859d-eb88148e61ad.jpg`, url: 'https://www.figma.com/design/1H3TbNJ7BRqyo2idbS5gth/moob02-%7C%7C-AI-Powered-Immigration-Case-Management?node-id=0-1&t=w5fKpXsp1q6NG6JC-1' },
{ title: 'SomSpot – Business App', kind: 'Mobile app', image: `${IMG}/8c75f5af-4322-4c89-8705-5e73ddd8f3a2.jpg`, url: 'https://www.figma.com/design/crenCSs5owXYgs04u8xuDI/taatiko12-%7C%7C-SomSpot---Business-App?node-id=0-1&t=htNne6u9XEzAuTsX-1' },
{ title: 'Servana', kind: 'Product design', image: `${IMG}/41c086dc-c189-4755-b96e-8c2770c23697.jpg`, url: 'https://www.figma.com/design/1QgnzfTR38uqBLWKU0a1CX/Servana?node-id=0-1&t=Db0jZdQ3Iaahdjg1-1' },
{ title: 'Swan Venue Custom Website', kind: 'Website', image: `${IMG}/bc0b202a-bcb6-4246-bed9-ec5c7652299a.jpg`, url: 'https://www.figma.com/design/uTLDunZ30u1aODhjBD4tNH/Swan-Venue-Custom-Website?node-id=0-1&t=hzWaus9q7ZEbPUah-1' },
{ title: 'KickCheck Website', kind: 'Website', image: `${IMG}/75d08aec-b220-41d8-b951-66a339b93227.jpg`, url: 'https://www.figma.com/design/Lw7aUFLsQfXtGxOoSbk6DQ/KickCheck-website?node-id=0-1&t=aLKGAbAvELlQ2ytH-1' },
{ title: 'Naculis Gaming App', kind: 'Mobile app', image: `${IMG}/18599121-e21e-4eb9-a5dd-b1758b1eb854.jpg`, url: 'https://www.figma.com/design/k2jeVf39oMezHRlILGMN6I/Naculis-Gamming-App?node-id=0-1&t=VKNVV3tcNCHlGkYp-1' },
{ title: 'Renegut Live Score Mobile App', kind: 'Mobile app', image: `${IMG}/96826c9e-0124-43dd-8d67-75817af67225.jpg`, url: 'https://www.figma.com/design/3N6UbrkFLDDqQsWaVpVcnT/Renegut-Live-Score-Mobile-App?node-id=0-1&t=QnHMHu3ECJd3EJ7L-1' },
{ title: 'Theory Panda', kind: 'Product design', image: `${IMG}/e6429465-898b-47a7-ac91-d5d91620620d.jpg`, url: 'https://www.figma.com/design/SZnrK5QVFnx3NdQ5r2xmWL/Theory-Panda-New?node-id=0-1&t=Ga6rsnLVhkCHOhhw-1' },
{ title: 'Özen Et – B2B', kind: 'Product design', image: `${IMG}/65cfcdb5-4d23-4e1e-bf02-8b3309d80e60.jpg`, url: 'https://www.figma.com/design/7ufsuk9gagYfPIyxgziZwT/canarslan4600---%C3%96zen-Et-%E2%80%93-B2B?node-id=0-1&t=SILbrWOWPgKL8W52-1' },
{ title: 'Kaz Putters – CO Application', kind: 'Mobile app', image: `${IMG}/71ca1bc3-3555-4351-bd33-23e6a524ed5d.jpg`, url: 'https://www.figma.com/design/MGQQbv3UuSMSITGVX7kARh/Kaz-Putters-%7C%7C-CO-Application?node-id=67-4526&t=o9BsT9LdJI13V6nA-1' },
{ title: 'Vegetarian Super Hero System (VSS)', kind: 'Product design', image: `${IMG}/9fbf80cc-bf83-4759-a575-8fffe62a81ca.jpg`, url: 'https://www.figma.com/design/HdIuB1qdzCs27VOvnJFiw7/Vegetarian-Super-Hero-System---VSS--?node-id=0-1&t=h95ahdLY1ABAsYCZ-1' },
{ title: 'Velin Beauty App & Web', kind: 'App & web', image: `${IMG}/bb05f2eb-c693-4e4f-959c-aa7c0f26d6cd.jpg`, url: 'https://www.figma.com/design/h6dsdrW1YTa76n5IbshWXj/Velin-Beauty-App---Web---Miriam-Ficarra?node-id=179-1164&t=YQIOmgkBkOcS7u75-1' },
{ title: 'NS Security App UI', kind: 'Mobile app', image: `${IMG}/0437d0fa-c452-42a5-b61e-53143fbcb1a5.jpg`, url: 'https://www.figma.com/design/PRIc14tpswuwhirPzCe3XV/NS-Security-App-UI?node-id=0-1&t=IprZVZtn3UGRbBXp-1' },
{ title: 'Buan Logistic Mobile App', kind: 'Mobile app', image: `${IMG}/9b30164c-b18a-4164-b5b6-d5d5eab9d083.jpg`, url: 'https://www.figma.com/design/V6oDNPJBmCDyqcJbeaFCrh/Buan-Logistic-Mobile-App?node-id=0-1&t=pBTorFMMDtNxuec7-1' },
{ title: 'Pet Mobile App', kind: 'Mobile app', image: `${IMG}/a180d54e-e53b-42ba-9f96-500d14a10d91.jpg`, url: 'https://www.figma.com/design/O5ts0yLWb1DuilENwCDKmG/raquellalfaro-%7C%7C-Pet-Mobile-App?node-id=0-1&t=9Zy9UsllO9tJMGRS-1' },
{ title: 'Food Delivery App', kind: 'Mobile app', image: `${IMG}/b3c63427-7d03-49c7-8168-3809dd651a68.jpg`, url: 'https://www.figma.com/design/4RTwFj2j4rr4e8p2xoYPUb/Happypphoto-%7C%7C-Food-Delivery-App?node-id=0-1&t=lhxk1dfqUsmgjBIG-1' },
{ title: 'Trip & Event Booking Application', kind: 'Mobile app', image: `${IMG}/0177fe9a-3edf-48a1-87c5-f1b0eb292312.jpg`, url: 'https://www.figma.com/design/9ZjBnKBL2BwESmULagLM9i/Trip---Event-Booking-Application?node-id=0-1&t=ARhKkFi1guv8Ijag-1' },
{ title: 'Messaging Application', kind: 'Mobile app', image: `${IMG}/817b9192-b53b-4773-8040-9fd0d0c4e2de.jpg`, url: 'https://www.figma.com/design/GcNWLC4qVzfVrsG8WnFDhe/Emanueletoc--emanueletocchet-%7C%7C-Normal-Messaging-Application?node-id=0-1&t=FKC65QohuG3GVKly-1' },
{ title: 'Existing App Work', kind: 'Mobile app', image: `${IMG}/f3214d08-05ac-4967-8256-a45aaf4044cf.jpg`, url: 'https://www.figma.com/design/VjJeUExWLNmT3J3g3C0LTg/alex6_lu-%7C%7C-Existing-app-work?node-id=186-285&t=bZ4Vd56plBsBqdad-1' },
{ title: 'Untitled', kind: 'Product design', image: `${IMG}/1bc56f55-1cea-422c-b2c1-e50edcdaa533.jpg`, url: 'https://www.figma.com/design/0FEUWuRrFzIx3nSaJHSXqs/Untitled?node-id=0-1&t=DzMjic19xpb1cagg-1' },
{ title: 'Expense Tracker Mobile App', kind: 'Mobile app', image: `${IMG}/007f34e3-13b8-42cc-869c-9f2f2d5eb77b.jpg`, url: 'https://www.figma.com/design/TCIETSKZVuFXTyUEmCfNN0/Expense-Tracker-Mobile-App---Cesar?node-id=0-1&t=zkuEWUCXu9uqgeaE-1' },
{ title: 'Smart Digestive Health Tracker', kind: 'Mobile app', image: `${IMG}/5f860674-d900-4c92-a54a-9a87d7f8f55d.jpg`, url: 'https://www.figma.com/design/H1A4MAxKGhHP3cxf4xGqdF/yugayo-%7C-Smart-Digestive-Health-Tracker?node-id=994-7815&t=cLTi4nZNn1nLFpnM-1' },
{ title: 'Zestafi™ Web Landing Page', kind: 'Website', image: `${IMG}/8522aba6-c964-48d1-a1cb-2c2ff3bb746e.jpg`, url: 'https://www.figma.com/design/iw8MQhoVUoY3o3YGmVWjCK/Zestafi%E2%84%A2-Web-Landing-Page---Peter?node-id=318-50896&t=TUqvoGHaNwZFQPmQ-1' },
{ title: 'In-Home Beauty Website', kind: 'Website', image: `${IMG}/ee9e736e-5d2d-466c-9fad-331965c05160.jpg`, url: 'https://www.figma.com/design/bwHvhwwAuSiwHE9H43J8r1/Faberge1---In-Home-Beauty-Website?node-id=0-1&t=MDnAQRRwspkXCTQk-1' },
{ title: 'University Digitalisation & Student Affairs Platform', kind: 'Web platform', image: `${IMG}/7a65fbda-980e-420e-966e-0ce91f59d0ac.jpg`, url: 'https://www.figma.com/design/GQETAQE6aTJaAQ1p2vJ01Z/University-Digitalisation-and-Student-Affairs-Platform--Melissa-?node-id=0-1&t=ufZ1jZxWBTJSpHqw-1' },
{ title: 'SM Pro Mobile App', kind: 'Mobile app', image: `${IMG}/38d1645e-5cff-4b81-9d09-876f2d45f408.jpg`, url: 'https://www.figma.com/design/cz7jZjuYjSDZ1rbh9ydJQb/clintlam87-%7C%7C-SM-Pro-Mobile-app?node-id=0-1&t=3fjEPX400Siku5wT-1' }];


export const figmaKinds: ('All' | FigmaProjectKind)[] = ['All', 'Mobile app', 'Website', 'Web platform', 'App & web', 'Product design'];