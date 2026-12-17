import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Briefcase,
  Building2,
  Check,
  ChevronRight,
  Clock,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  FileText,
  Gauge,
  Globe,
  Handshake,
  type IconNode,
  Layers,
  LayoutGrid,
  Lock,
  Mail,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Workflow
} from 'lucide';

const ICON_REGISTRY: Record<string, IconNode> = {
  'code-2': Code2,
  'brain-circuit': BrainCircuit,
  globe: Globe,
  smartphone: Smartphone,
  cloud: Cloud,
  workflow: Workflow,
  'building-2': Building2,
  compass: Compass,
  'shield-check': ShieldCheck,
  layers: Layers,
  cpu: Cpu,
  gauge: Gauge,
  handshake: Handshake,
  server: Server,
  'layout-grid': LayoutGrid,
  database: Database,
  terminal: Terminal,
  'arrow-up-right': ArrowUpRight,
  'arrow-right': ArrowRight,
  'arrow-down': ArrowDown,
  sparkles: Sparkles,
  check: Check,
  lock: Lock,
  'file-text': FileText,
  briefcase: Briefcase,
  clock: Clock,
  'chevron-right': ChevronRight,
  mail: Mail
};

@Component({
  selector: 'vh-icon',
  standalone: true,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      [attr.stroke-width]="strokeWidth()"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      @for (node of nodes(); track $index) {
        @switch (node[0]) {
          @case ('path') {
            <path [attr.d]="node[1]['d']" />
          }
          @case ('circle') {
            <circle
              [attr.cx]="node[1]['cx']"
              [attr.cy]="node[1]['cy']"
              [attr.r]="node[1]['r']"
            />
          }
          @case ('rect') {
            <rect
              [attr.x]="node[1]['x']"
              [attr.y]="node[1]['y']"
              [attr.width]="node[1]['width']"
              [attr.height]="node[1]['height']"
              [attr.rx]="node[1]['rx']"
              [attr.ry]="node[1]['ry']"
            />
          }
          @case ('line') {
            <line
              [attr.x1]="node[1]['x1']"
              [attr.y1]="node[1]['y1']"
              [attr.x2]="node[1]['x2']"
              [attr.y2]="node[1]['y2']"
            />
          }
          @case ('ellipse') {
            <ellipse
              [attr.cx]="node[1]['cx']"
              [attr.cy]="node[1]['cy']"
              [attr.rx]="node[1]['rx']"
              [attr.ry]="node[1]['ry']"
            />
          }
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 0;
      flex-shrink: 0;
    }
    svg {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IconComponent {
  readonly name = input.required<string>();
  readonly size = input<number>(20);
  readonly strokeWidth = input<number>(1.6);

  protected readonly nodes = computed<IconNode>(
    () => ICON_REGISTRY[this.name()] ?? Code2
  );
}
