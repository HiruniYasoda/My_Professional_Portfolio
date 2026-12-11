import React, { useState, useEffect } from 'react';
import { apiRequest } from '../services/api';
import { motion } from 'framer-motion';
import { Youtube, Pencil } from 'lucide-react';
import AchievementCard from '../Components/ACard';
import { useAdmin } from '../Context/AdminContext';
import {
  AchievementsEditModal,
  AchievementsData,
  AchievementItem,
} from '../Components/Admin/AchievementsEditModal';

// --- DEFAULT ACHIEVEMENTS (EXISTING + 5 CERTIFICATES) ---
const DEFAULT_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-shecoderess',
    rank: '1st Runners Up',
    title: 'SHECODERess V6.0',
    description: 'The hack and design showdown.',
    organization: 'IEEE (WIE) Student Branch Affinity Group, Uva Wellassa University Sri Lanka',
    image: 'she.png',
    stars: 5,
  },
  {
    id: 'ach-hackora',
    rank: '1st Runner-Up',
    title: 'HackOra 2026',
    description: 'Hack the Gap hackathon — Team Idea Igniters.',
    organization: 'Department of Business Management, Faculty of Management Studies, Sabaragamuwa University of Sri Lanka (2026)',
    image: '/achievements/hackora.jpg',
    stars: 5,
  },
  {
    id: 'ach-algoarena',
    rank: '4th Place',
    title: 'AlgoArena',
    description: 'Inter-university coding competition.',
    organization: 'IEEE Student Branch and Computer Society Chapter, University of Sri Jayewardenepura',
    image: 'algoarenalogo.webp',
    stars: 4,
  },
  {
    id: 'ach-hacklikeagirl',
    rank: 'Top 10 Finalist',
    title: 'Hack Like a Girl 3.0',
    description: 'Selected among Top 10 Finalist Teams — Team Book Me.',
    organization: 'SLASSCOM (Sri Lanka Association for Software and Services Companies) in collaboration with Norway',
    image: '/achievements/hack-like-a-girl.jpg',
    stars: 4,
  },
  {
    id: 'ach-codewithwie',
    rank: 'Finalist',
    title: 'CODE with WIE 2026',
    description: 'Coding competition finalist — Team Idea Igniters.',
    organization: 'IEEE Women in Engineering (WIE) Affinity Group of Sri Lanka (2026)',
    image: '/achievements/code-with-wie.jpg',
    stars: 4,
  },
  {
    id: 'ach-beautyofcloud',
    rank: 'Finalist',
    title: 'Beauty of Cloud 2.0',
    description: 'Inter-university ideathon finalist — Team Cloud Titans.',
    organization: 'IEEE Computer Society Student Branch Chapter, University of Sri Jayewardenepura (2026)',
    image: '/achievements/beauty-of-cloud.jpg',
    stars: 4,
  },
  {
    id: 'ach-pearlhack',
    rank: 'Finalist',
    title: 'PearlHack 4.0 - Designathon',
    description: 'Designathon finalist — Team Idea Igniters.',
    organization: 'IEEE WIE Student Branch Affinity Group, Sabaragamuwa University of Sri Lanka',
    image: '/achievements/pearlhack.jpg',
    stars: 4,
  },
  {
    id: 'ach-sdgsprints',
    rank: 'Finalist',
    title: 'SDG Sprints',
    description: 'Coding competition focused on Sustainable Development Goals.',
    organization: 'IEEE Sri Lanka Section SIGHT',
    image: 'logo.png',
    stars: 3,
  },
  {
    id: 'ach-devthon',
    rank: 'Semi Finalist',
    title: 'Dev{thon} 3.0',
    description: 'Premier web development competition.',
    organization: 'Leo Club, University of Moratuwa',
    image: 'Devthon.png',
    stars: 3,
  },
  {
    id: 'ach-ballerina',
    rank: 'Successfully Completed',
    title: 'Innovate with Ballerina',
    description: 'Idea hackathon powered by WSO2.',
    organization: 'IEEE Student Branch, IEEE CS Student Branch Chapter of University of Moratuwa',
    image: 'Ballerina-Integrator_Hero-Blage.webp',
    stars: 3,
  },
];

const DEFAULT_ACHIEVEMENTS_DATA: AchievementsData = {
  teamName: 'Idea Igniters',
  teamLogo: 'II.png',
  youtubeUrl: 'https://youtube.com',
  achievements: DEFAULT_ACHIEVEMENTS,
};

/**
 * Standalone Achievements section displaying hackathon awards, certifications,
 * and team milestones in an animated purple-accented card grid.
 */
const Achievements: React.FC = () => {
  const { isAdmin } = useAdmin();
  const [data, setData] = useState<AchievementsData>(DEFAULT_ACHIEVEMENTS_DATA);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch saved achievements from MongoDB, keeping defaults as fallback
  useEffect(() => {
    apiRequest<AchievementsData>('/achievements')
      .then((serverData) => {
        if (serverData && serverData.achievements && serverData.achievements.length > 0) {
          setData(serverData);
        }
      })
      .catch((err) => console.log('Using default achievements fallback:', err));
  }, []);

  // Persist achievements changes to backend
  const handleSave = async (updated: AchievementsData) => {
    setData(updated);
    try {
      await apiRequest('/achievements', {
        method: 'PUT',
        body: JSON.stringify(updated),
      });
    } catch (err: any) {
      alert(err.message || 'Failed to save achievements to database. Ensure you are logged in!');
    }
  };

  const teamName = data.teamName || 'Idea Igniters';
  const teamLogo = data.teamLogo || 'II.png';
  const youtubeUrl = data.youtubeUrl || 'https://youtube.com';

  return (
    <section id="achievements" className="relative w-full bg-black overflow-hidden py-24">
      {/* Ambient Purple Background Glows */}
      <div className="absolute top-[15%] left-[-10%] w-[450px] h-[450px] bg-purple-900/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Edit Modal */}
        <AchievementsEditModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialData={data}
          onSave={handleSave}
        />

        {/* --- HEADER SECTION --- */}
        <div className="flex flex-col items-center text-center mb-16 relative">
          {isAdmin && (
            <div className="mb-4 flex justify-center">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-purple-600 border border-purple-400/50 text-white shadow-[0_0_20px_rgba(168,85,247,0.7)] hover:scale-105 hover:bg-purple-500 transition-all flex items-center gap-1.5 text-xs font-bold z-30"
                title="Edit Achievements"
              >
                <Pencil size={14} />
                <span>Edit Achievements</span>
              </button>
            </div>
          )}

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-4"
          >
            My{' '}
            <span className="text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">
              Achievements
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-slate-400 max-w-2xl text-lg font-light mb-8"
          >
            Milestones and recognitions conquered across national hackathons, designathons, and competitive coding challenges.
          </motion.p>

          {/* TEAM BADGE (Glass Bubble) */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.25, type: 'spring' }}
            className="flex items-center gap-4 bg-white/10 border border-purple-500/30 px-6 py-3 rounded-full backdrop-blur-md shadow-[0_0_20px_rgba(168,85,247,0.2)] hover:bg-white/15 transition-all group"
          >
            {/* Team Logo */}
            <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-900 border border-purple-400 flex items-center justify-center">
              <img
                src={
                  teamLogo.startsWith('data:') || teamLogo.startsWith('http') || teamLogo.startsWith('/')
                    ? teamLogo
                    : `/${teamLogo}`
                }
                alt={teamName}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://placehold.co/100x100/purple/white?text=Team';
                }}
              />
            </div>

            <div className="text-left">
              <span className="text-xs text-slate-400 uppercase tracking-wider block">Team</span>
              <span className="text-white font-bold text-lg leading-none">{teamName}</span>
            </div>

            <div className="h-8 w-[1px] bg-white/20 mx-2" />

            {/* YouTube Link */}
            <motion.a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-500"
              whileHover={{ scale: 1.2, color: '#ff0000' }}
            >
              <Youtube size={28} />
            </motion.a>
          </motion.div>
        </div>

        {/* --- CARDS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8 mt-14">
          {data.achievements.map((item, index) => (
            <AchievementCard
              key={item.id || index}
              index={index}
              rank={item.rank}
              title={item.title}
              description={item.description}
              organization={item.organization}
              image={item.image}
              starCount={item.stars}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
