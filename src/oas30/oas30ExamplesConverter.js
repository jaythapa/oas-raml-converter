// @flow
'use strict';

const _ = require('lodash');

class Oas30ExamplesConverter {
  static createComponentsExamples(responses) {
    const examples = {};
    if (!_.isArray(responses) || _.isEmpty(responses)) {
      return examples;
    }

    responses.forEach(response => {
      if (!response.bodies || !_.isArray(response.bodies)) {
        return;
      }

      response.bodies.forEach(body => {
        if (!body.definition || !body.definition.examples) {
          return;
        }

        const bodyExamples = body.definition.examples;
        if (_.isObject(bodyExamples) && !_.isArray(bodyExamples)) {
          Object.entries(bodyExamples).forEach(([exampleName, exampleValue]) => {
            const normalizedName = this.normalizeExampleName(exampleName);
            if (!examples[normalizedName]) {
              examples[normalizedName] = {
                value: exampleValue
              };
            }
          });
        }
      });
    });

    return examples;
  }

  static normalizeExampleName(name) {
    return name
      .replace(/([A-Z])/g, ' $1')
      .split(/[\s_-]+/)
      .filter(word => word.length > 0)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join('');
  }

  static convertToRef(exampleName) {
    const normalizedName = this.normalizeExampleName(exampleName);
    return {
      $ref: `#/components/examples/${normalizedName}`
    };
  }
}

module.exports = Oas30ExamplesConverter;