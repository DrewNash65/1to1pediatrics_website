"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface ProviderLink {
  title: string
  description: string
  link: string
}

interface TelehealthStartProps {
  title?: string
  subtitle?: string
  features: ProviderLink[]
}

export function TelehealthStartSection({ title, subtitle, features }: TelehealthStartProps) {
  const [attested, setAttested] = useState(false)

  return (
    <section className="py-12 md:py-16 bg-gradient-to-br from-stone-50 via-amber-50/30 to-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate-200/20 bg-[size:20px_20px] opacity-50"></div>

      <div className="container mx-auto px-4 relative z-10">
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && (
              <h2 className="mb-4 text-2xl sm:text-3xl font-bold md:text-4xl bg-gradient-to-r from-slate-700 to-teal-700 bg-clip-text text-transparent">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* California location attestation — required before the provider links activate */}
        <div className="max-w-3xl mx-auto mb-10">
          <Card className="border-teal-600/40 shadow-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg sm:text-xl">Before You Connect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <CardDescription className="text-sm sm:text-base leading-relaxed">
                Our providers are licensed to practice medicine in California, and our malpractice
                coverage applies to visits where the patient is physically in California. For that
                reason, we need you to confirm your location at the start of every telehealth visit.
                We don&apos;t verify this — but if you&apos;re not in California, we can&apos;t see you by
                telehealth today, and the visit will need to be rescheduled or handled in person.
              </CardDescription>
              <label htmlFor="ca-attestation" className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  id="ca-attestation"
                  type="checkbox"
                  checked={attested}
                  onChange={(e) => setAttested(e.target.checked)}
                  className="mt-1 h-5 w-5 flex-shrink-0 accent-teal-700"
                />
                <span className="text-sm sm:text-base font-medium text-slate-800">
                  I attest that I am physically located in California right now.
                </span>
              </label>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const cardContent = (
              <>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg sm:text-xl flex items-center gap-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-teal-500 to-slate-500 rounded-full flex-shrink-0"></div>
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-sm sm:text-base leading-relaxed whitespace-pre-line">
                    {feature.description}
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  {attested ? (
                    <div className="flex items-center text-primary font-medium">
                      <span>Visit Link</span>
                      <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  ) : (
                    <div className="flex items-center text-muted-foreground font-medium">
                      <span>Check the box above to enable</span>
                    </div>
                  )}
                </CardFooter>
              </>
            )

            if (attested) {
              return (
                <a
                  key={index}
                  href={feature.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group transition-all duration-300"
                >
                  <Card className="h-full group-hover:shadow-2xl group-hover:scale-105 group-hover:border-primary/30 transition-all duration-300">
                    {cardContent}
                  </Card>
                </a>
              )
            }

            return (
              <div key={index} aria-disabled="true" className="opacity-60 cursor-not-allowed">
                <Card className="h-full">
                  {cardContent}
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
