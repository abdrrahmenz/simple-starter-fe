import AppLogoIcon from './app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center">
                <AppLogoIcon className="size-8" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="truncate leading-tight font-semibold">
                    Ahlaan
                </span>
                <span className="truncate text-xs text-muted-foreground leading-tight">
                    Travel
                </span>
            </div>
        </>
    );
}
