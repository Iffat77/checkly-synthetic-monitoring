import data from "../profiles.json";
import { ApiCheck, AssertionBuilder } from "checkly/constructs";
import { profileGroup } from "./groups.check";

function createProfileCheck(profile) {
  const logicalId = `profile-${profile.id}`;
  new ApiCheck(logicalId, {
    name: profile.name,
    group: profileGroup,
    request: {
      method: "GET",
      url: profile.profile_url,
      headers: [
        { key: "Authorization", value: "Bearer {{PROFILE_API_TOKEN}}" },
      ],
      assertions: [
        AssertionBuilder.statusCode().equals(200),
        AssertionBuilder.jsonBody('$.name').equals(profile.name),
        AssertionBuilder.jsonBody('$.id').equals(profile.id),
      ],
    },
  });
}

for (const profile of data.users) {
  createProfileCheck(profile);
}
