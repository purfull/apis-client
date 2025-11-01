import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import UsageChart from "../components/UsageChart";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Activity, CreditCard, Key, TrendingUp } from "lucide-react";

const recentLogs = [
  { endpoint: "/email/verify", status: "200", time: "2 min ago" },
  { endpoint: "/location/lookup", status: "200", time: "5 min ago" },
  { endpoint: "/form/submit", status: "201", time: "8 min ago" },
  { endpoint: "/email/verify", status: "200", time: "12 min ago" },
  { endpoint: "/location/lookup", status: "429", time: "15 min ago" },
];

const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Monitor your API usage and performance</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="API Calls"
              value="12,543"
              icon={Activity}
              trend="+12% from last month"
            />
            <StatCard
              title="Credits Remaining"
              value="8,457"
              icon={CreditCard}
              trend="Standard Plan"
            />
            <StatCard
              title="Active Keys"
              value="3"
              icon={Key}
              trend="2 production, 1 test"
            />
            <StatCard
              title="Success Rate"
              value="99.8%"
              icon={TrendingUp}
              trend="Excellent performance"
            />
          </div>

          {/* Chart */}
          <UsageChart />

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent API Calls</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentLogs.map((log, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <code className="text-sm font-mono text-foreground">{log.endpoint}</code>
                      <Badge
                        variant={log.status === "200" || log.status === "201" ? "default" : "destructive"}
                      >
                        {log.status}
                      </Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">{log.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
