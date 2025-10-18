'use client'

export default function AgeGate() {
  return (
    <div className="space-y-4 max-w-md mx-auto py-10">
      <h1 className="text-xl font-semibold">Please confirm your age</h1>
      <p>You must be 21+ to enter.</p>
      <button
        className="border px-4 py-2 rounded"
        onClick={() => {
          document.cookie = `age_verified=true; path=/; max-age=${60 * 60 * 24 * 365}`
          window.location.href = '/'
        }}
      >
        I am 21+
      </button>
    </div>
  )
}
