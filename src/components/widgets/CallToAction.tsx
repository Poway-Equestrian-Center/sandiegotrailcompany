import Button from '~/components/ui/Button';
import Headline from '~/components/ui/Headline';
import WidgetWrapper from '~/components/ui/WidgetWrapper';
import type { CallToAction as Cta, Headline as HeadlineProps, Widget } from '~/types';

interface Props extends Omit<HeadlineProps, 'classes'>, Widget {
  actions?: Cta[];
}

/** Port of widgets/CallToAction.astro. */
export default function CallToAction({
  title,
  subtitle,
  tagline,
  actions,
  id,
  isDark = false,
  classes = {},
  bg,
}: Props) {
  return (
    <WidgetWrapper id={id} isDark={isDark} containerClass={`max-w-6xl mx-auto ${classes?.container ?? ''}`} bg={bg}>
      <div className="max-w-3xl mx-auto text-center p-6 rounded-md shadow-xl dark:shadow-none dark:border dark:border-slate-600">
        <Headline
          title={title}
          subtitle={subtitle}
          tagline={tagline}
          classes={{
            container: 'mb-0 md:mb-0',
            title: 'text-4xl md:text-4xl font-bold tracking-tighter mb-4 font-heading',
            subtitle: 'text-xl text-muted dark:text-slate-400',
          }}
        />
        {actions && actions.length > 0 && (
          <div className="max-w-xs sm:max-w-md m-auto flex flex-nowrap flex-col sm:flex-row sm:justify-center gap-4 mt-6">
            {actions.map((action, i) => (
              <div key={i} className="flex w-full sm:w-auto">
                <Button {...action} class="w-full sm:mb-0" />
              </div>
            ))}
          </div>
        )}
      </div>
    </WidgetWrapper>
  );
}
