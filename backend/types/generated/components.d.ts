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

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about.point': AboutPoint;
      'about.team-member': AboutTeamMember;
      'about.value': AboutValue;
    }
  }
}
