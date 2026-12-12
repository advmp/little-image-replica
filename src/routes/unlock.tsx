import { createFileRoute, useRouter } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useState, type FormEvent } from 'react';
import { ArrowRight, LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { unlockSite } from '@/lib/gate.functions';
import { pageHead } from '@/lib/site-meta';

export const Route = createFileRoute('/unlock')({
  head: () => pageHead('Private Site Access', 'Enter the shared password to access the private XVolt website.'),
  component: Unlock,
});

function Unlock() {
  const router = useRouter();
  const unlock = useServerFn(unlockSite);
  const [error, setError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(false);
    setSubmitting(true);
    const password = new FormData(event.currentTarget).get('password') as string;
    try {
      const { ok } = await unlock({ data: { password } });
      if (ok) {
        await router.navigate({ to: '/' });
        return;
      }
      setError(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return <main className="flex min-h-[70vh] items-center justify-center px-5 py-16">
    <section className="w-full max-w-md rounded-lg border border-border bg-card p-8 sm:p-10" aria-labelledby="unlock-heading">
      <div className="feature-icon"><LockKeyhole /></div>
      <p className="eyebrow mt-7">Private preview</p>
      <h1 id="unlock-heading" className="mt-4 text-3xl font-medium leading-tight text-primary">This site is password protected.</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">Enter the shared password to continue. Access will remain unlocked on this device for seven days.</p>
      <form className="mt-8 space-y-5" onSubmit={onSubmit}>
        <div className="space-y-2">
          <Label htmlFor="site-password">Password</Label>
          <Input id="site-password" name="password" type="password" autoComplete="current-password" autoFocus required aria-invalid={error} aria-describedby={error ? 'password-error' : undefined} className="h-11" />
          {error && <p id="password-error" role="alert" className="text-sm text-destructive">Incorrect password. Please try again.</p>}
        </div>
        <Button type="submit" size="lg" className="w-full" disabled={submitting}>{submitting ? 'Unlocking…' : 'Unlock site'}<ArrowRight /></Button>
      </form>
    </section>
  </main>;
}
