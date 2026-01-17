import AppLogoIcon from '@/components/common/app-logo-icon';

export default function AuthLayout({
    children,
    title,
    description,
}: {
    children: React.ReactNode;
    title: string;
    description: string;
}) {
    return (
        <div className="relative grid h-dvh flex-col items-center justify-center px-8 sm:px-0 lg:max-w-none lg:grid-cols-2 lg:px-0">
            <div className="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
                <div className="absolute inset-0 bg-zinc-900" />
                <div className="relative z-20 flex items-center text-lg font-medium">
                    <div className="flex aspect-square size-9 items-center justify-center">
                        <AppLogoIcon className="size-8" />
                    </div>
                    <div className="ml-2 grid flex-1 text-left text-sm">
                        <span className="truncate leading-tight font-semibold uppercase">
                            Ahlaan
                        </span>
                        <span className="truncate text-xs text-muted-foreground leading-tight">
                            Travel
                        </span>
                    </div>
                </div>
            </div>
            <div className="w-full lg:p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    <div className="relative z-20 flex items-center justify-center lg:hidden" >
                        <AppLogoIcon className="w-10 h-10 fill-current text-black md:text-white sm:h-12" />
                    </div>
                    <div className="flex flex-col items-start gap-2 text-left">
                        <h1 className="text-xl font-medium">{title}</h1>
                        <p className="text-sm text-muted-foreground">
                            {description}
                        </p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
