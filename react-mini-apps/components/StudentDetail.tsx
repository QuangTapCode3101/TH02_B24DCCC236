
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { Student } from '../types';

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center p-8">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
  </div>
);

interface InfoRowProps {
  label: string;
  value: string;
}

const InfoRow: React.FC<InfoRowProps> = ({ label, value }) => (
  <div className="flex flex-col sm:flex-row border-t border-gray-200 dark:border-gray-700 pt-3 first:border-t-0 first:pt-0">
    <p className="w-full sm:w-1/3 text-gray-500 dark:text-gray-400 font-semibold">{label}</p>
    <p className="w-full sm:w-2/3 text-gray-800 dark:text-gray-200">{value}</p>
  </div>
);


const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStudent = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get<Student>(`https://jsonplaceholder.typicode.com/users/${id}`);
        setStudent(response.data);
      } catch (err) {
        setError('Không thể tải thông tin sinh viên.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (!student) return <p className="text-center text-gray-500">Không tìm thấy sinh viên.</p>;

  return (
    <div className="max-w-2xl mx-auto">
      <Link to="/students" className="inline-flex items-center mb-6 text-blue-600 dark:text-blue-400 hover:underline">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        Quay lại danh sách
      </Link>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
        <h2 className="text-3xl font-bold mb-2">{student.name}</h2>
        <p className="text-lg text-gray-500 dark:text-gray-400 mb-6">@{student.username}</p>
        <div className="space-y-4">
          <InfoRow label="Email" value={student.email} />
          <InfoRow label="Phone" value={student.phone} />
          <InfoRow label="Website" value={student.website} />
          <InfoRow label="Company" value={student.company.name} />
          <InfoRow label="Address" value={`${student.address.street}, ${student.address.suite}, ${student.address.city}`} />
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
