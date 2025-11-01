import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";


const ApiCard = ({ title, description, endpoint, icon: Icon, category }) => {
  return (
    <Card className="hover:shadow-glow transition-all duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent rounded-lg">
              <Icon className="text-accent-foreground" size={24} />
            </div>
            <div>
              <CardTitle className="text-xl">{title}</CardTitle>
              <Badge variant="secondary" className="mt-2">
                {category}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <CardDescription className="text-base">{description}</CardDescription>
        <div className="p-3 bg-muted rounded-md">
          <code className="text-sm text-muted-foreground">{endpoint}</code>
        </div>
        <Button className="w-full">View Documentation</Button>
      </CardContent>
    </Card>
  );
};

export default ApiCard