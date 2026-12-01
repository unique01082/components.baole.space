import * as React from "react";
import { Result, type ResultProps } from "./result";
import { EmptyState, type EmptyStateProps } from "./empty-state";
import notFoundSrc from "./illustrations/error-404.webp";
import serverErrorSrc from "./illustrations/error-500.webp";
import forbiddenSrc from "./illustrations/forbidden.webp";
import maintenanceSrc from "./illustrations/maintenance.webp";
import noResultsSrc from "./illustrations/no-results.webp";
import offlineSrc from "./illustrations/offline.webp";
import successSrc from "./illustrations/success.webp";
import welcomeSrc from "./illustrations/welcome.webp";

// Tree-shaking contract: every preset is created by a `/*#__PURE__*/` factory
// call and references only its own image, so an app that imports `NotFound`
// bundles only error-404.webp. Do not collect the images into a shared lookup
// object — that would pull every image into every consumer.

export const notFoundIllustration: string = notFoundSrc;
export const serverErrorIllustration: string = serverErrorSrc;
export const forbiddenIllustration: string = forbiddenSrc;
export const maintenanceIllustration: string = maintenanceSrc;
export const noResultsIllustration: string = noResultsSrc;
export const offlineIllustration: string = offlineSrc;
export const successIllustration: string = successSrc;
export const welcomeIllustration: string = welcomeSrc;

export type ResultPresetProps = Partial<ResultProps>;
export type EmptyStatePresetProps = Partial<EmptyStateProps>;

function createResultPreset(
  displayName: string,
  defaults: Pick<ResultProps, "illustration" | "title" | "subtitle" | "status">,
) {
  const Preset = React.forwardRef<HTMLDivElement, ResultPresetProps>(
    (props, ref) => <Result ref={ref} {...defaults} {...props} />,
  );
  Preset.displayName = displayName;
  return Preset;
}

function createEmptyStatePreset(
  displayName: string,
  defaults: Pick<EmptyStateProps, "illustration" | "title" | "description">,
) {
  const Preset = React.forwardRef<HTMLDivElement, EmptyStatePresetProps>(
    (props, ref) => <EmptyState ref={ref} {...defaults} {...props} />,
  );
  Preset.displayName = displayName;
  return Preset;
}

export const NotFound = /*#__PURE__*/ createResultPreset("NotFound", {
  illustration: notFoundSrc,
  status: "warning",
  title: "Page not found",
  subtitle: "The page you're looking for doesn't exist or has been moved.",
});

export const ServerError = /*#__PURE__*/ createResultPreset("ServerError", {
  illustration: serverErrorSrc,
  status: "error",
  title: "Something went wrong",
  subtitle: "An unexpected error occurred on our side. Please try again.",
});

export const Forbidden = /*#__PURE__*/ createResultPreset("Forbidden", {
  illustration: forbiddenSrc,
  status: "error",
  title: "Access denied",
  subtitle: "You don't have permission to view this page.",
});

export const Offline = /*#__PURE__*/ createResultPreset("Offline", {
  illustration: offlineSrc,
  status: "warning",
  title: "You're offline",
  subtitle: "Check your internet connection and try again.",
});

export const Maintenance = /*#__PURE__*/ createResultPreset("Maintenance", {
  illustration: maintenanceSrc,
  status: "info",
  title: "Down for maintenance",
  subtitle: "We're making a few improvements. Please check back soon.",
});

export const Success = /*#__PURE__*/ createResultPreset("Success", {
  illustration: successSrc,
  status: "success",
  title: "All done!",
  subtitle: "Your changes have been saved.",
});

export const Welcome = /*#__PURE__*/ createResultPreset("Welcome", {
  illustration: welcomeSrc,
  status: "info",
  title: "Welcome aboard",
  subtitle: "Everything is set up. Let's get started.",
});

export const NoResults = /*#__PURE__*/ createEmptyStatePreset("NoResults", {
  illustration: noResultsSrc,
  title: "No results found",
  description: "Try a different keyword or adjust your filters.",
});
