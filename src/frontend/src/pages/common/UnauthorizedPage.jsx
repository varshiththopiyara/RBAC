import { Link } from "react-router-dom";
import { ShieldX } from "lucide-react";
import EmptyState from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function UnauthorizedPage() {
  return (
    <Card>
      <EmptyState
        icon={ShieldX}
        title="You don't have access to this page"
        description="Your role doesn't permit viewing this section. If you think this is a mistake, contact your administrator."
        action={
          <Button asChild variant="outline">
            <Link to="/">Back to my home</Link>
          </Button>
        }
      />
    </Card>
  );
}
