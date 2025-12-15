"use client";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function PortfolioCard(props) {
  return (
    <div className=" flex flex-wrap justify-center justify-wrap">
      <Card className="w-full max-w-md shadow-xl rounded-2xl border border-indigo-100 bg-white hover:shadow-2xl transition-shadow duration-300">
        {/* Header Section */}
        <CardHeader className="flex flex-col items-center text-center gap-3 bg-linear-to-r from-indigo-600 to-purple-600 text-white rounded-t-2xl py-8">
          {/* Profile Image */}
          <Avatar className="w-28 h-28 ring-4 ring-white/60">

            <AvatarImage src={props.image} alt="Profile Image" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>

          <CardTitle className="text-2xl font-bold">{props.user}</CardTitle>
          <CardDescription className="text-sm text-indigo-100">
             {props.dev}
          </CardDescription>
        </CardHeader>

        {/* Content Section */}
        <CardContent className="space-y-5 pt-6">
          {/* Description */}
          <p className="text-sm text-gray-600 text-center leading-relaxed">
           {props.description}
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-2 justify-center">
            <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200">{props.skill1}</Badge>
            <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200">{props.skill2}</Badge>
            <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-200">{props.skill3}</Badge>
            <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200">{props.skill4}</Badge>
            <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200">{props.skill5}</Badge>
            <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-200">{props.skill6}</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
