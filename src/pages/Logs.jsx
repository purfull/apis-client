import Sidebar from "../components/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Search } from "lucide-react";

const logsData = [
  { id: 1, endpoint: "/v1/email/verify", method: "POST", status: 200, timestamp: "2025-01-15 14:32:10", duration: "42ms" },
  { id: 2, endpoint: "/v1/location/lookup", method: "GET", status: 200, timestamp: "2025-01-15 14:30:05", duration: "38ms" },
  { id: 3, endpoint: "/v1/form/submit", method: "POST", status: 301, timestamp: "2025-01-15 14:28:22", duration: "156ms" },
  { id: 4, endpoint: "/v1/email/verify", method: "POST", status: 200, timestamp: "2025-01-15 14:25:45", duration: "45ms" },
  { id: 5, endpoint: "/v1/location/lookup", method: "GET", status: 429, timestamp: "2025-01-15 14:22:30", duration: "12ms" },
  { id: 6, endpoint: "/v1/email/verify", method: "POST", status: 400, timestamp: "2025-01-15 14:20:15", duration: "28ms" },
  { id: 7, endpoint: "/v1/form/submit", method: "POST", status: 201, timestamp: "2025-01-15 14:18:00", duration: "142ms" },
  { id: 8, endpoint: "/v1/location/lookup", method: "GET", status: 200, timestamp: "2025-01-15 14:15:33", duration: "40ms" },
];

const Logs = () => {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">API Logs</h1>
            <p className="text-muted-foreground">View and filter your API request history</p>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input placeholder="Search endpoints..." className="pl-10" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="success">Success (2xx)</SelectItem>
                <SelectItem value="error">Error (4xx, 5xx)</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="today">
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Date" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">Last 7 days</SelectItem>
                <SelectItem value="month">Last 30 days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Logs Table */}
          <Card>
            <CardHeader>
              <CardTitle>Request History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Endpoint</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Method</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Duration</th>
                      <th className="text-left p-4 text-sm font-medium text-muted-foreground">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logsData.map((log) => (
                      <tr key={log.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="p-4">
                          <code className="text-sm font-mono text-foreground">{log.endpoint}</code>
                        </td>
                        <td className="p-4">
                          <Badge variant="outline">{log.method}</Badge>
                        </td>
                        <td className="p-4">
                          <Badge
                            variant={
                              log.status >= 200 && log.status < 300
                                ? "default"
                                : log.status >= 400
                                ? "destructive"
                                : "secondary"
                            }
                          >
                            {log.status}
                          </Badge>
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">{log.duration}</td>
                        <td className="p-4 text-sm text-muted-foreground">{log.timestamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Logs;
