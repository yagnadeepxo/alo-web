"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase"
import { useRouter, useParams } from "next/navigation"
import type { User } from "@supabase/auth-helpers-nextjs"
import Image from "next/image"

interface DailyUsage {
  id: string
  user_id: string
  date: string
  chatgpt_total_time: number
  claude_total_time: number
  perplexity_total_time: number
  today_chatgpt_prompts: number
  today_claude_prompts: number
  today_perplexity_prompts: number
  created_at: string
  updated_at: string
}

interface UserProfile {
  id: string
  username: string | null
  created_at: string
  updated_at: string
}

interface DayTileProps {
  date: Date
  usage: DailyUsage | null
  onClick: (date: Date, usage: DailyUsage | null, event: React.MouseEvent) => void
}

interface FloatingTooltipProps {
  date: Date | null
  usage: DailyUsage | null
  position: { x: number; y: number }
  onClose: () => void
}

function formatTime(milliseconds: number) {
  const seconds = Math.floor(milliseconds / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (days > 0) {
    return `${days}d ${hours % 24}h ${minutes % 60}m`
  } else if (hours > 0) {
    return `${hours}h ${minutes % 60}m`
  } else if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`
  } else {
    return `${seconds}s`
  }
}

function DayTile({ date, usage, onClick }: DayTileProps) {
  const totalTime = usage ? usage.chatgpt_total_time + usage.claude_total_time + usage.perplexity_total_time : 0

  const totalPrompts = usage
    ? usage.today_chatgpt_prompts + usage.today_claude_prompts + usage.today_perplexity_prompts
    : 0

  const intensity = Math.min(totalTime / 3600000 + totalPrompts / 10, 4)

  const getIntensityClass = (intensity: number) => {
    if (intensity === 0) return "bg-gray-100 border-gray-200"
    if (intensity <= 1) return "bg-green-200 border-green-300"
    if (intensity <= 2) return "bg-green-400 border-green-500"
    if (intensity <= 3) return "bg-green-600 border-green-700"
    return "bg-green-800 border-green-900"
  }

  return (
    <div
      onClick={(e) => onClick(date, usage, e)}
      className={`
        w-3 h-3 rounded-sm border cursor-pointer transition-all duration-200 hover:scale-125 hover:shadow-sm
        ${getIntensityClass(intensity)}
      `}
      title={`${date.toLocaleDateString()}\n${totalTime > 0 ? formatTime(totalTime) : "No activity"}\n${totalPrompts} prompts`}
    />
  )
}

function FloatingTooltip({ date, usage, position, onClose }: FloatingTooltipProps) {
  if (!date) return null

  const brandColors = {
    chatgpt: "#10a37f",
    claude: "#FF6B35",
    perplexity: "#20808d",
  }

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div
        className="fixed z-50 bg-white border border-gray-300 rounded-lg shadow-xl p-4 w-80"
        style={{
          left: Math.min(position.x, window.innerWidth - 320),
          top: Math.min(position.y, window.innerHeight - 300),
          fontFamily: "monospace",
        }}
      >
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-black">
            {date.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </h3>
        </div>

        {!usage ? (
          <div className="text-center py-6 text-gray-500">
            <p>No activity recorded</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Image src="/chatgpt.png" alt="ChatGPT" width={24} height={24} className="rounded" />
                <div>
                  <div className="font-semibold" style={{ color: brandColors.chatgpt }}>
                    ChatGPT
                  </div>
                  <div className="text-xs text-gray-600">{usage.today_chatgpt_prompts} prompts</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-black">{formatTime(usage.chatgpt_total_time)}</div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Image src="/claude.png" alt="Claude" width={24} height={24} className="rounded" />
                <div>
                  <div className="font-semibold" style={{ color: brandColors.claude }}>
                    Claude
                  </div>
                  <div className="text-xs text-gray-600">{usage.today_claude_prompts} prompts</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-black">{formatTime(usage.claude_total_time)}</div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Image src="/perplexity.jpeg" alt="Perplexity" width={24} height={24} className="rounded" />
                <div>
                  <div className="font-semibold" style={{ color: brandColors.perplexity }}>
                    Perplexity
                  </div>
                  <div className="text-xs text-gray-600">{usage.today_perplexity_prompts} prompts</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-black">{formatTime(usage.perplexity_total_time)}</div>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-black">Total Time:</span>
                <span className="font-bold text-black">
                  {formatTime(usage.chatgpt_total_time + usage.claude_total_time + usage.perplexity_total_time)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium text-black">Total Prompts:</span>
                <span className="font-bold text-black">
                  {usage.today_chatgpt_prompts + usage.today_claude_prompts + usage.today_perplexity_prompts}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

function ContributionGrid({ usageData }: { usageData: DailyUsage[] }) {
  const [tooltip, setTooltip] = useState<{
    date: Date
    usage: DailyUsage | null
    position: { x: number; y: number }
  } | null>(null)

  const usageMap = new Map(
    usageData.map((usage) => {
      const date = new Date(usage.date + "T00:00:00")
      const dateString =
        date.getFullYear() +
        "-" +
        String(date.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(date.getDate()).padStart(2, "0")
      return [dateString, usage]
    }),
  )

  const generateYearGrid = () => {
    const today = new Date()
    const currentYear = today.getFullYear()
    const startDate = new Date(currentYear, 0, 1)
    const startSunday = new Date(startDate)
    const dayOfWeek = startDate.getDay()
    if (dayOfWeek !== 0) {
      startSunday.setDate(startDate.getDate() - dayOfWeek)
    }

    const dates = []
    const totalWeeks = 53

    for (let week = 0; week < totalWeeks; week++) {
      for (let day = 0; day < 7; day++) {
        const date = new Date(startSunday)
        date.setDate(startSunday.getDate() + week * 7 + day)
        dates.push(date)
      }
    }

    return dates
  }

  const dates = generateYearGrid()
  const weeks = []

  for (let i = 0; i < dates.length; i += 7) {
    weeks.push(dates.slice(i, i + 7))
  }

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  const monthLabels = []
  let currentMonth = -1

  for (let weekIndex = 0; weekIndex < weeks.length; weekIndex++) {
    const firstDayOfWeek = weeks[weekIndex][0]

    if (firstDayOfWeek && 
        firstDayOfWeek.getFullYear() === new Date().getFullYear() && 
        firstDayOfWeek.getMonth() !== currentMonth) {
      currentMonth = firstDayOfWeek.getMonth()
      monthLabels.push({
        month: monthNames[currentMonth],
        weekIndex,
      })
    }
  }

  const handleDayClick = (date: Date, usage: DailyUsage | null, event: React.MouseEvent) => {
    event.preventDefault()
    setTooltip({
      date,
      usage,
      position: { x: event.clientX + 10, y: event.clientY + 10 },
    })
  }

  const handleCloseTooltip = () => {
    setTooltip(null)
  }

  return (
    <>
      <div className="bg-white border border-gray-200 p-6 rounded-lg" style={{ fontFamily: "monospace" }}>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-black mb-2">Daily Activity</h2>
          <p className="text-sm text-gray-600">AI assistant usage throughout the year</p>
        </div>

        <div className="overflow-x-auto">
          <div className="inline-block min-w-full">
            <div className="relative mb-2 h-4">
              <div className="absolute left-8 top-0">
                {monthLabels.map(({ month, weekIndex }) => (
                  <div
                    key={`${month}-${weekIndex}`}
                    className="absolute text-xs text-gray-600 font-medium"
                    style={{
                      left: `${weekIndex * 16}px`,
                    }}
                  >
                    {month}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex">
              <div className="flex flex-col justify-start mr-2">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, index) => (
                  <div key={day} className="h-3 mb-1 text-xs text-gray-600 flex items-center justify-end w-6">
                    {index % 2 === 1 ? day : ""}
                  </div>
                ))}
              </div>

              <div className="flex gap-1">
                {weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="flex flex-col gap-1">
                    {week.map((date, dayIndex) => {
                      const today = new Date()
                      const currentYear = today.getFullYear()

                      if (date.getFullYear() !== currentYear || date > today) {
                        return <div key={dayIndex} className="w-3 h-3" />
                      }

                      const dateString =
                        date.getFullYear() +
                        "-" +
                        String(date.getMonth() + 1).padStart(2, "0") +
                        "-" +
                        String(date.getDate()).padStart(2, "0")
                      const usage = usageMap.get(dateString) || null

                      return <DayTile key={dateString} date={date} usage={usage} onClick={handleDayClick} />
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-600">Less</div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-gray-100 border border-gray-200 rounded-sm"></div>
            <div className="w-3 h-3 bg-green-200 border border-green-300 rounded-sm"></div>
            <div className="w-3 h-3 bg-green-400 border border-green-500 rounded-sm"></div>
            <div className="w-3 h-3 bg-green-600 border border-green-700 rounded-sm"></div>
            <div className="w-3 h-3 bg-green-800 border border-green-900 rounded-sm"></div>
          </div>
          <div className="text-sm text-gray-600">More</div>
        </div>
      </div>

      {tooltip && (
        <FloatingTooltip
          date={tooltip.date}
          usage={tooltip.usage}
          position={tooltip.position}
          onClose={handleCloseTooltip}
        />
      )}
    </>
  )
}

export default function UsernamePage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [profileUser, setProfileUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [usageData, setUsageData] = useState<DailyUsage[]>([])
  const [loadingUsage, setLoadingUsage] = useState(true)
  const [isOwnProfile, setIsOwnProfile] = useState(false)
  const [showCreateUsername, setShowCreateUsername] = useState(false)
  const router = useRouter()
  const params = useParams()
  const supabase = createClient()
  
  const username = params.username as string

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Get current authenticated user (but don't require it)
        const { data: { user } } = await supabase.auth.getUser()
        setCurrentUser(user)

        // Fetch the profile user by username (this should work without authentication)
        const { data: profile, error } = await supabase
          .from("users")
          .select("*")
          .eq("username", username.toLowerCase())
          .single()

        if (error || !profile) {
          // Username doesn't exist
          setLoading(false)
          // Don't redirect immediately, show the "username not found" UI
          return
        }

        setProfileUser(profile)
        setIsOwnProfile(user ? user.id === profile.id : false)

        // Fetch usage data for the profile user (should be publicly readable)
        const { data: usage, error: usageError } = await supabase
          .from("daily_usage")
          .select("*")
          .eq("user_id", profile.id)
          .order("date", { ascending: true })

        if (usageError) {
          console.error("Error fetching usage data:", usageError)
          // Don't fail completely, just show empty data
          setUsageData([])
        } else {
          setUsageData(usage || [])
        }

      } catch (error) {
        console.error("Error fetching data:", error)
        // Don't redirect on error, just show empty state
      } finally {
        setLoading(false)
        setLoadingUsage(false)
      }
    }

    if (username) {
      fetchData()
    }
  }, [username, supabase])

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (!error) {
      router.push("/auth/login")
    }
  }

  const handleCreateUsername = () => {
    router.push("/create-username")
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white" style={{ fontFamily: "monospace" }}>
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-black"></div>
      </div>
    )
  }

  if (showCreateUsername) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center" style={{ fontFamily: "monospace" }}>
        <div className="max-w-md w-full text-center space-y-6">
          <div>
            <h2 className="text-3xl font-bold text-black">
              Username Not Found
            </h2>
            <p className="mt-2 text-gray-600">
              The username @{username} doesn't exist.
            </p>
          </div>

          {currentUser && (
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Would you like to claim this username?
              </p>
              <button
                onClick={handleCreateUsername}
                className="w-full bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-md font-medium transition-colors duration-200"
              >
                Create Username
              </button>
            </div>
          )}

          <button
            onClick={() => router.push("/")}
            className="text-gray-600 hover:text-black transition-colors duration-200"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    )
  }

  if (!profileUser) {
    // Username doesn't exist - show 404-like page
    return (
      <div className="min-h-screen bg-white flex items-center justify-center" style={{ fontFamily: "monospace" }}>
        <div className="max-w-md w-full text-center space-y-6">
          <div>
            <h2 className="text-3xl font-bold text-black">
              User Not Found
            </h2>
            <p className="mt-2 text-gray-600">
              The username @{username} doesn't exist.
            </p>
          </div>

          {currentUser && (
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Would you like to claim this username?
              </p>
              <button
                onClick={handleCreateUsername}
                className="w-full bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-md font-medium transition-colors duration-200"
              >
                Claim @{username}
              </button>
            </div>
          )}

          <button
            onClick={() => router.push("/")}
            className="text-gray-600 hover:text-black transition-colors duration-200"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    )
  }

  const totalTime = usageData.reduce(
    (acc, usage) => acc + usage.chatgpt_total_time + usage.claude_total_time + usage.perplexity_total_time,
    0,
  )
  const totalPrompts = usageData.reduce(
    (acc, usage) => acc + usage.today_chatgpt_prompts + usage.today_claude_prompts + usage.today_perplexity_prompts,
    0,
  )
  const activeDays = usageData.filter(
    (usage) => usage.chatgpt_total_time + usage.claude_total_time + usage.perplexity_total_time > 0,
  ).length

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "monospace" }}>
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-black">ALO</h1>
              <span className="text-gray-400">/</span>
              <span className="text-lg text-black">@{profileUser.username}</span>
            </div>
            <div className="flex items-center space-x-4">
              {currentUser ? (
                <>
                  {isOwnProfile ? (
                    <button
                      onClick={() => router.push("/a/dashboard")}
                      className="text-sm text-gray-600 hover:text-black transition-colors duration-200"
                    >
                      Dashboard
                    </button>
                  ) : (
                    <span className="text-sm text-gray-700">
                      Viewing as {currentUser.user_metadata?.full_name || currentUser.email}
                    </span>
                  )}
                  <button
                    onClick={handleSignOut}
                    className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <button
                  onClick={() => router.push("/auth/login")}
                  className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black">@{profileUser.username}</h1>
          <p className="text-gray-600 mt-2">
            {isOwnProfile ? "Your AI usage statistics" : `${profileUser.username}'s AI usage statistics`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white border border-gray-200 p-6 rounded-lg">
            <div className="text-2xl font-bold text-black">{formatTime(totalTime)}</div>
            <div className="text-sm text-gray-600">Total Time</div>
          </div>
          <div className="bg-white border border-gray-200 p-6 rounded-lg">
            <div className="text-2xl font-bold text-black">{totalPrompts.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Total Prompts</div>
          </div>
          <div className="bg-white border border-gray-200 p-6 rounded-lg">
            <div className="text-2xl font-bold text-black">{activeDays}</div>
            <div className="text-sm text-gray-600">Active Days</div>
          </div>
        </div>

        {loadingUsage ? (
          <div className="bg-white border border-gray-200 p-6 rounded-lg">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
            </div>
          </div>
        ) : (
          <ContributionGrid usageData={usageData} />
        )}
      </main>
    </div>
  )
}