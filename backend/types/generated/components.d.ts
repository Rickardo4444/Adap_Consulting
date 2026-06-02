import type { Schema, Struct } from '@strapi/strapi';

export interface AboutPoint extends Struct.ComponentSchema {
  collectionName: 'components_about_points';
  info: {
    displayName: 'point';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface AboutTeamMember extends Struct.ComponentSchema {
  collectionName: 'components_about_team_members';
  info: {
    description: '';
    displayName: 'team-member';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    name: Schema.Attribute.String;
    role: Schema.Attribute.String;
  };
}

export interface AboutValue extends Struct.ComponentSchema {
  collectionName: 'components_about_values';
  info: {
    displayName: 'value';
  };
  attributes: {
    desc: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedFooterLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_footer_links';
  info: {
    displayName: 'footer-link';
  };
  attributes: {
    href: Schema.Attribute.String;
    label: Schema.Attribute.String;
    path: Schema.Attribute.String;
    targetId: Schema.Attribute.String;
  };
}

export interface SharedHeroButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_hero_buttons';
  info: {
    description: '';
    displayName: 'hero-button';
  };
  attributes: {
    href: Schema.Attribute.String;
    label: Schema.Attribute.String;
    path: Schema.Attribute.String;
    targetId: Schema.Attribute.String;
    variant: Schema.Attribute.Enumeration<['primary', 'secondary']>;
  };
}

export interface SharedServiceOption extends Struct.ComponentSchema {
  collectionName: 'components_shared_service_options';
  info: {
    displayName: 'service-option';
  };
  attributes: {
    title: Schema.Attribute.String;
  };
}

export interface SharedStatItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_stat_items';
  info: {
    displayName: 'stat-item';
  };
  attributes: {
    label: Schema.Attribute.Text;
    value: Schema.Attribute.Text;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about.point': AboutPoint;
      'about.team-member': AboutTeamMember;
      'about.value': AboutValue;
      'shared.footer-link': SharedFooterLink;
      'shared.hero-button': SharedHeroButton;
      'shared.service-option': SharedServiceOption;
      'shared.stat-item': SharedStatItem;
    }
  }
}
