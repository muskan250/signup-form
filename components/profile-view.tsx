"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { LogOut, Calendar } from "lucide-react"
import { signOut } from "@/lib/actions"
import { useState } from "react"

interface Profile {
  id: string
  email: string
  full_name: string
  phone: string
  date_of_birth: string
  gender: string
  profile_completed: boolean
  created_at: string
  updated_at: string
}

interface ProfileViewProps {
  profile: Profile
}

export default function ProfileView({ profile }: ProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [firstName, setFirstName] = useState(profile.full_name?.split(" ")[0] || "")
  const [lastName, setLastName] = useState(profile.full_name?.split(" ").slice(1).join(" ") || "")
  const [phone, setPhone] = useState(profile.phone || "")
  const [dateOfBirth, setDateOfBirth] = useState(profile.date_of_birth || "")
  const [stylePreference, setStylePreference] = useState(profile.gender || "men")
  const [country, setCountry] = useState("")
  const [city, setCity] = useState("")

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">C</span>
          </div>
          <span className="text-xl font-semibold text-gray-900">Cerope</span>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="text-purple-600 border-purple-200 hover:bg-purple-50 bg-transparent">
            Explore More ↗
          </Button>
          <form action={signOut}>
            <Button type="submit" variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </form>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex min-h-[calc(100vh-88px)]">
        {/* Left Side - Form */}
        <div className="flex-1 flex items-center justify-center px-8 py-12">
          <div className="w-full max-w-md space-y-6">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-semibold text-gray-900 mb-2">
                {isEditing ? "Edit your User account" : "Your Profile"}
              </h1>
              {!isEditing && <p className="text-gray-600">View and manage your account information</p>}
            </div>

            {isEditing ? (
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-sm font-medium text-gray-700">
                    First Name *
                  </Label>
                  <Input
                    id="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Enter first name"
                    className="h-12 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-sm font-medium text-gray-700">
                    Last Name
                  </Label>
                  <Input
                    id="lastName"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Enter last name"
                    className="h-12 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Date of Birth*</Label>
                  <div className="relative">
                    <Input
                      type="date"
                      value={dateOfBirth}
                      onChange={(e) => setDateOfBirth(e.target.value)}
                      className="h-12 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                    />
                    <Calendar className="absolute right-3 top-3 h-5 w-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-medium text-gray-700">Style Preference*</Label>
                  <RadioGroup value={stylePreference} onValueChange={setStylePreference} className="flex gap-6">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="men" id="men" className="border-gray-300 text-purple-600" />
                      <Label htmlFor="men" className="text-sm text-gray-700">
                        Men
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="women" id="women" className="border-gray-300 text-purple-600" />
                      <Label htmlFor="women" className="text-sm text-gray-700">
                        Women
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="both" id="both" className="border-gray-300 text-purple-600" />
                      <Label htmlFor="both" className="text-sm text-gray-700">
                        Both
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter phone number"
                      className="h-12 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">Country *</Label>
                    <Input
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="Enter country"
                      className="h-12 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">City</Label>
                  <Select>
                    <SelectTrigger className="h-12 border-gray-200 focus:border-purple-500 focus:ring-purple-500">
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new-york">New York</SelectItem>
                      <SelectItem value="london">London</SelectItem>
                      <SelectItem value="paris">Paris</SelectItem>
                      <SelectItem value="tokyo">Tokyo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    variant="outline"
                    className="flex-1 h-12 border-gray-200 text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1 h-12 bg-black hover:bg-gray-800 text-white">
                    Save Changes
                  </Button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600">Full Name</p>
                      <p className="font-medium text-gray-900">{profile.full_name}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium text-gray-900">{profile.email}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-medium text-gray-900">{profile.phone || "Not provided"}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600">Date of Birth</p>
                      <p className="font-medium text-gray-900">
                        {profile.date_of_birth ? new Date(profile.date_of_birth).toLocaleDateString() : "Not provided"}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600">Style Preference</p>
                      <p className="font-medium text-gray-900 capitalize">{profile.gender || "Not specified"}</p>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => setIsEditing(true)}
                  className="w-full h-12 bg-black hover:bg-gray-800 text-white"
                >
                  Edit Profile
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Illustration */}
        <div className="flex-1 bg-gradient-to-br from-purple-100 via-blue-50 to-purple-50 flex items-center justify-center p-8">
          <div className="relative">
            <img
              src="/cerope-portrait-branded.png"
              alt="Profile illustration"
              className="w-80 h-96 object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
