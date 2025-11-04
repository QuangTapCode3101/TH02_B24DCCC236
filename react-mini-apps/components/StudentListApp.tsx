
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Student } from '../types';

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center p-8">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
  </div>
);

const StudentListApp: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get<Student[]>('https://jsonplaceholder.typicode.com/users');
        setStudents(response.data);
      } catch (err) {
        setError('Không thể tải danh sách sinh viên.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-center text-blue-600 dark:text-blue-400">Danh sách Sinh viên</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map(student => (
          <Link to={`/students/${student.id}`} key={student.id} className="block group">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {student.name}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2">{student.email}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default StudentListApp;
