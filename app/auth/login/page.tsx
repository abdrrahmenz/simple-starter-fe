import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/components/layout/auth-layout';

export default function AuthLogin() {
    return (
        <AuthLayout
            title="Ahlaan Travel"
            description="Please log in to use the ticket booking system."
        >
            <div className="flex flex-col gap-6">
                <div className="grid gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="username">Username</Label>
                        <Input
                            id="username"
                            name="username"
                            required
                            autoFocus
                            tabIndex={1}
                            autoComplete="username"
                            placeholder="johndoe"
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            name="password"
                            required
                            tabIndex={2}
                            autoComplete="current-password"
                            placeholder="mypassword"
                        />
                    </div>

                    <div className="flex items-center space-x-3">
                        <Checkbox
                            id="remember"
                            name="remember"
                            tabIndex={3}
                        />
                        <Label htmlFor="remember">Remember me</Label>
                    </div>

                    <Button
                        type="submit"
                        className="mt-4 w-full"
                        tabIndex={4}
                        data-test="login-button"
                    >
                        Login
                    </Button>
                </div>
            </div>
        </AuthLayout>
    );
}
