import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockUsers, mockCompanies } from "@/utils/mockData";

export default function Home() {
  return (
    <div className="container mx-auto py-10 px-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">React Prototyping Boilerplate</h1>
        <p className="text-muted-foreground">
          A complete setup with Vite, React, Tailwind CSS, shadcn/ui, and React Router
        </p>
      </div>

      <div className="mb-8">
        <Link to="/form">
          <Button size="lg">View Multi-Step Form Example</Button>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Mock Users</CardTitle>
            <CardDescription>Sample user data for prototyping</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockUsers.slice(0, 3).map((user) => (
                <div key={user.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted">
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                  <div className="flex-1">
                    <div className="font-medium">{user.name}</div>
                    <div className="text-sm text-muted-foreground">{user.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mock Companies</CardTitle>
            <CardDescription>Sample company data for prototyping</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockCompanies.slice(0, 3).map((company) => (
                <div key={company.id} className="p-2 rounded-lg hover:bg-muted">
                  <div className="font-medium">{company.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {company.industry} • {company.employees} employees
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Features Included</CardTitle>
          <CardDescription>Everything you need to start prototyping</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="grid md:grid-cols-2 gap-2">
            <li className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Vite + React setup</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Tailwind CSS configured</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>shadcn/ui components</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>React Router navigation</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Mock data utilities</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Form validation with Zod</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
