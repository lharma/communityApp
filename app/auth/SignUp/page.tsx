'use client';

import { useActionState } from 'react';
import { signUpWithEmail } from './singUp-action';
import { Loader, User, Mail, Lock, Layers } from 'lucide-react';

export default function SignUpForm() {
  const [state, formAction, isPending] = useActionState(signUpWithEmail, null);

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#060608] overflow-hidden">

      {/* Ambient blobs */}
      <div className="pointer-events-none fixed -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-orange-500 opacity-15 blur-[80px] animate-pulse" />
      <div className="pointer-events-none fixed -bottom-20 -right-20 w-[320px] h-[320px] rounded-full bg-orange-400 opacity-15 blur-[80px]" />

      <form
        action={formAction}
        className="relative w-[420px] rounded-3xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-xl px-10 py-11 shadow-[0_40px_80px_rgba(0,0,0,0.6)]"
      >
        {/* Icon mark */}
        <div className="mb-7 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-[0_8px_24px_rgba(249,115,22,0.4)]">
          <Layers className="h-5 w-5 text-white" />
        </div>

        <h1 className="font-black text-[26px] tracking-tight text-white leading-tight">
          Create your account
        </h1>
        <p className="mt-1.5 mb-9 text-sm font-light text-white/40">
          Join thousands of teams already using the platform.
        </p>

        {/* Name */}
        <div className="mb-[18px] flex flex-col gap-1.5">
          <label htmlFor="name" className="text-[11px] font-medium uppercase tracking-widest text-white/50">
            Full Name
          </label>
          <div className="relative flex items-center">
            <input
              id="name" name="name" type="text" required placeholder="John Doe"
              className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/20 outline-none transition-all focus:border-orange-500/60 focus:bg-orange-500/[0.04] focus:ring-[3px] focus:ring-orange-500/10"
            />
            <User className="pointer-events-none absolute left-3.5 h-4 w-4 text-white/20" />
          </div>
        </div>

        {/* Email */}
        <div className="mb-[18px] flex flex-col gap-1.5">
          <label htmlFor="email" className="text-[11px] font-medium uppercase tracking-widest text-white/50">
            Email Address
          </label>
          <div className="relative flex items-center">
            <input
              id="email" name="email" type="email" required placeholder="john@company.com"
              className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/20 outline-none transition-all focus:border-orange-500/60 focus:bg-orange-500/[0.04] focus:ring-[3px] focus:ring-orange-500/10"
            />
            <Mail className="pointer-events-none absolute left-3.5 h-4 w-4 text-white/20" />
          </div>
        </div>

        {/* Password */}
        <div className="mb-[18px] flex flex-col gap-1.5">
          <label htmlFor="password" className="text-[11px] font-medium uppercase tracking-widest text-white/50">
            Password
          </label>
          <div className="relative flex items-center">
            <input
              id="password" name="password" type="password" required placeholder="Min. 8 characters"
              className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/20 outline-none transition-all focus:border-orange-500/60 focus:bg-orange-500/[0.04] focus:ring-[3px] focus:ring-orange-500/10"
            />
            <Lock className="pointer-events-none absolute left-3.5 h-4 w-4 text-white/20" />
          </div>
        </div>

        {/* Error */}
        {state?.error && (
          <div className="mb-3 rounded-xl border border-red-500/15 bg-red-500/[0.08] px-4 py-2.5 text-sm text-red-400">
            {state.error}
          </div>
        )}

        <div className="my-5 h-px bg-white/[0.06]" />

        {/* Submit */}
        <button
          type="submit"
          disabled={isPending}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 py-3.5 text-[15px] font-bold text-white shadow-[0_4px_20px_rgba(249,115,22,0.4)] transition-all hover:-translate-y-px hover:shadow-[0_8px_28px_rgba(249,115,22,0.5)] active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isPending ? <Loader className="h-4.5 w-4.5 animate-spin" /> : 'Create Account'}
        </button>

        <p className="mt-5 text-center text-sm text-white/30">
          Already have an account?{' '}
          <a href="/auth/SignIn" className="font-medium text-orange-500 hover:underline">Sign in</a>
        </p>
      </form>
    </div>
  );
}