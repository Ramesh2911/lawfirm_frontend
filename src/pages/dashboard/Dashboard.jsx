import {
  Briefcase,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

const Dashboard = () => {
    
  const stats = [
    {
      title: "Total Cases",
      count: 120,
      icon: <Briefcase className="h-7 w-7 text-blue-600" />,
      bg: "bg-blue-50",
    },
    {
      title: "Pending Cases",
      count: 32,
      icon: <Clock className="h-7 w-7 text-yellow-600" />,
      bg: "bg-yellow-50",
    },
    {
      title: "Approved Cases",
      count: 68,
      icon: <CheckCircle className="h-7 w-7 text-green-600" />,
      bg: "bg-green-50",
    },
    {
      title: "Rejected Cases",
      count: 20,
      icon: <XCircle className="h-7 w-7 text-red-600" />,
      bg: "bg-red-50",
    },
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Dashboard</h2>
     
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className={`rounded-xl p-5 shadow-sm ${item.bg}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{item.title}</p>
                <h3 className="text-2xl font-bold mt-1">
                  {item.count}
                </h3>
              </div>

              <div className="p-3 bg-white rounded-full shadow">
                {item.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
