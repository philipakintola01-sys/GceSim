import React from 'react';
import { SubjectId } from '../types';
import { MathematicsIcon } from './icons/MathematicsIcon';
import { EnglishIcon } from './icons/EnglishIcon';
import { PhysicsIcon } from './icons/PhysicsIcon';
import { ChemistryIcon } from './icons/ChemistryIcon';
import { BiologyIcon } from './icons/BiologyIcon';
import { EconomicsIcon } from './icons/EconomicsIcon';
import { GeographyIcon } from './icons/GeographyIcon';
import { GovernmentIcon } from './icons/GovernmentIcon';
import { LiteratureIcon } from './icons/LiteratureIcon';
import { CommerceIcon } from './icons/CommerceIcon';
import { AccountingIcon } from './icons/AccountingIcon';
import { ICTIcon } from './icons/ICTIcon';

interface SubjectSelectorProps {
  onSelectSubject: (subject: SubjectId) => void;
}

const subjects = [
  { id: SubjectId.Mathematics, name: 'Mathematics', icon: MathematicsIcon, color: 'text-red-500', bgColor: 'bg-red-50' },
  { id: SubjectId.English, name: 'English', icon: EnglishIcon, color: 'text-blue-500', bgColor: 'bg-blue-50' },
  { id: SubjectId.Physics, name: 'Physics', icon: PhysicsIcon, color: 'text-purple-500', bgColor: 'bg-purple-50' },
  { id: SubjectId.Chemistry, name: 'Chemistry', icon: ChemistryIcon, color: 'text-green-500', bgColor: 'bg-green-50' },
  { id: SubjectId.Biology, name: 'Biology', icon: BiologyIcon, color: 'text-yellow-500', bgColor: 'bg-yellow-50' },
  { id: SubjectId.Economics, name: 'Economics', icon: EconomicsIcon, color: 'text-teal-500', bgColor: 'bg-teal-50' },
  { id: SubjectId.Geography, name: 'Geography', icon: GeographyIcon, color: 'text-orange-500', bgColor: 'bg-orange-50' },
  { id: SubjectId.Government, name: 'Government', icon: GovernmentIcon, color: 'text-slate-500', bgColor: 'bg-slate-50' },
  { id: SubjectId.Literature, name: 'Literature', icon: LiteratureIcon, color: 'text-rose-500', bgColor: 'bg-rose-50' },
  { id: SubjectId.Commerce, name: 'Commerce', icon: CommerceIcon, color: 'text-cyan-500', bgColor: 'bg-cyan-50' },
  { id: SubjectId.Accounting, name: 'Accounting', icon: AccountingIcon, color: 'text-lime-500', bgColor: 'bg-lime-50' },
  { id: SubjectId.ICT, name: 'ICT', icon: ICTIcon, color: 'text-sky-500', bgColor: 'bg-sky-50' },
];

export const SubjectSelector: React.FC<SubjectSelectorProps> = ({ onSelectSubject }) => {
  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Choose Your Subject
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Select a subject to start your practice exam.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {subjects.map((subject) => (
          <button
            key={subject.id}
            onClick={() => onSelectSubject(subject.id)}
            className="group relative flex flex-col items-center justify-center p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-2 focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50"
          >
            <div className={`p-4 rounded-full ${subject.bgColor}`}>
              <subject.icon className={`h-16 w-16 ${subject.color}`} />
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-800">{subject.name}</h3>
            <span className="absolute bottom-4 text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold">Start Practice</span>
          </button>
        ))}
      </div>
    </div>
  );
};
