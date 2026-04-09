$images = @(
  @{name="jan.jpg"; text="January+Fog+Winter"; bg="4a5568"},
  @{name="feb.jpg"; text="February+Flowers"; bg="ed64a6"},
  @{name="mar.jpg"; text="March+Bloom"; bg="f6ad55"},
  @{name="apr.jpg"; text="April+Warm+Sun"; bg="ecc94b"},
  @{name="may.jpg"; text="May+Heat"; bg="ed8936"},
  @{name="jun.jpg"; text="June+Dusty+Heat"; bg="c05621"},
  @{name="jul.jpg"; text="July+Rain"; bg="2b6cb0"},
  @{name="aug.jpg"; text="August+Greenery"; bg="38a169"},
  @{name="sep.jpg"; text="September+Cloudy"; bg="a0aec0"},
  @{name="oct.jpg"; text="October+Festive"; bg="d69e2e"},
  @{name="nov.jpg"; text="November+Diwali"; bg="dd6b20"},
  @{name="dec.jpg"; text="December+Cold+Calm"; bg="2c5282"}
)

foreach ($img in $images) {
   Invoke-WebRequest -Uri "https://placehold.co/1200x800/$($img.bg)/FFF/jpeg?text=$($img.text)" -OutFile "d:/tuf/public/images/$($img.name)"
}
